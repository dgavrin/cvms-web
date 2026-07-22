import { OAuthProvider } from '@entities/OAuthProvider';
import { TokenPair } from '@shared/store';

export type OAuthSuccessMessage = {
  type: 'cvms:oauth-success';
  accessToken: string;
  refreshToken: string;
};
export type OAuthPopupResult =
  | { ok: true; tokens: TokenPair }
  | { ok: false; reason: 'blocked' | 'cancelled' | 'timeout' };

const POPUP_TIMEOUT_MS = 2 * 60 * 1000;

export function getApiOrigin(): string | null {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!baseUrl) {
    return null;
  }
  try {
    return new URL(baseUrl).origin;
  } catch {
    return null;
  }
}

export function isOAuthSuccessMessage(
  data: unknown,
): data is OAuthSuccessMessage {
  if (typeof data !== 'object' || data === null) {
    return false;
  }
  const candidate = data as Record<string, unknown>;
  return (
    candidate.type === 'cvms:oauth-success' &&
    typeof candidate.accessToken === 'string' &&
    candidate.accessToken.length > 0 &&
    typeof candidate.refreshToken === 'string' &&
    candidate.refreshToken.length > 0
  );
}

export function startOAuthPopup(
  provider: OAuthProvider,
): Promise<OAuthPopupResult> {
  const apiOrigin = getApiOrigin();
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiOrigin || !baseUrl) {
    return Promise.resolve({ ok: false, reason: 'blocked' });
  }

  const width = 520;
  const height = 720;
  const left = window.screenX + (window.outerWidth - width) / 2;
  const top = window.screenY + (window.outerHeight - height) / 2;
  const popup = window.open(
    `${baseUrl}/auth/${provider}`,
    'cvms-oauth',
    `popup=yes,width=${width},height=${height},left=${left},top=${top}`,
  );

  if (!popup) {
    return Promise.resolve({ ok: false, reason: 'blocked' });
  }

  return new Promise((resolve) => {
    let settled = false;
    const finish = (result: OAuthPopupResult) => {
      if (settled) {
        return;
      }

      settled = true;
      window.clearInterval(closedPoll);
      window.clearTimeout(timeoutId);
      window.removeEventListener('message', onMessage);
      resolve(result);
    };

    const onMessage = (event: MessageEvent) => {
      if (
        event.origin !== apiOrigin ||
        event.source !== popup ||
        !isOAuthSuccessMessage(event.data)
      ) {
        return;
      }

      finish({
        ok: true,
        tokens: {
          accessToken: event.data.accessToken,
          refreshToken: event.data.refreshToken,
        },
      });
    };

    const closedPoll = window.setInterval(() => {
      if (popup.closed) {
        finish({ ok: false, reason: 'cancelled' });
      }
    }, 400);

    const timeoutId = window.setTimeout(() => {
      popup.close();
      finish({ ok: false, reason: 'timeout' });
    }, POPUP_TIMEOUT_MS);

    window.addEventListener('message', onMessage);
  });
}
