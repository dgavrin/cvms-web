import { OAuthProvider } from '@entities/OAuthProvider';
import { TokenPair } from '@shared/store';

export type OAuthSuccessMessage = {
  type: 'cvms:oauth-success';
  accessToken: string;
  refreshToken: string;
};

export const OAUTH_ERROR_CODES = [
  'ROLE_REQUIRED',
  'ROLE_NOT_ALLOWED_ON_LOGIN',
  'USER_BLOCKED',
  'EMAIL_REQUIRED',
  'INVALID_ROLE',
  'INVALID_STATE',
  'OAUTH_FAILED',
] as const;

export type OAuthErrorCode = (typeof OAUTH_ERROR_CODES)[number];

export type OAuthErrorMessage = {
  type: 'cvms:oauth-error';
  code: OAuthErrorCode;
};
export type OAuthPopupResult =
  | { ok: true; tokens: TokenPair }
  | {
      ok: false;
      reason: 'blocked' | 'cancelled' | 'timeout' | OAuthErrorCode;
    };

const POPUP_TIMEOUT_MS = 2 * 60 * 1000;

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

export function isOAuthErrorMessage(data: unknown): data is OAuthErrorMessage {
  if (typeof data !== 'object' || data === null) return false;
  const candidate = data as Record<string, unknown>;
  return (
    candidate.type === 'cvms:oauth-error' &&
    typeof candidate.code === 'string' &&
    (OAUTH_ERROR_CODES as readonly string[]).includes(candidate.code)
  );
}

export type StartOAuthPopupOptions = {
  role?: 'CANDIDATE' | 'RECRUITER';
};

export function startOAuthPopup(
  provider: OAuthProvider,
  options?: StartOAuthPopupOptions,
): Promise<OAuthPopupResult> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!baseUrl) {
    return Promise.resolve({ ok: false, reason: 'blocked' });
  }

  const width = 520;
  const height = 720;
  const left = window.screenX + (window.outerWidth - width) / 4;
  const top = window.screenY + (window.outerHeight - height) / 4;
  const roleSearchParam = options?.role
    ? `?role=${encodeURIComponent(options.role)}`
    : '';
  const popup = window.open(
    `${baseUrl}/auth/${provider}${roleSearchParam}`,
    'cvms-oauth',
    `popup=yes,width=${width},height=${height},left=${left},top=${top}`,
  );

  if (!popup) {
    return Promise.resolve({ ok: false, reason: 'blocked' });
  }

  return new Promise((resolve) => {
    let settled = false;
    let closeGraceId: number | undefined;

    const finish = (result: OAuthPopupResult) => {
      if (settled) return;
      settled = true;
      window.clearInterval(closedPoll);
      window.clearTimeout(timeoutId);
      if (closeGraceId !== undefined) window.clearTimeout(closeGraceId);
      window.removeEventListener('message', onMessage);
      resolve(result);
    };

    const onMessage = (event: MessageEvent) => {
      if (event.origin !== new URL(baseUrl).origin || event.source !== popup) {
        return;
      }

      if (isOAuthSuccessMessage(event.data)) {
        finish({
          ok: true,
          tokens: {
            accessToken: event.data.accessToken,
            refreshToken: event.data.refreshToken,
          },
        });
        return;
      }

      if (isOAuthErrorMessage(event.data)) {
        finish({ ok: false, reason: event.data.code });
      }
    };

    const closedPoll = window.setInterval(() => {
      if (!popup.closed) return;
      window.clearInterval(closedPoll);
      closeGraceId = window.setTimeout(() => {
        finish({ ok: false, reason: 'cancelled' });
      }, 150);
    }, 400);

    const timeoutId = window.setTimeout(() => {
      popup.close();
      finish({ ok: false, reason: 'timeout' });
    }, POPUP_TIMEOUT_MS);

    window.addEventListener('message', onMessage);
  });
}
