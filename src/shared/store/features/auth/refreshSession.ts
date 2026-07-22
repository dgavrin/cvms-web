import { getRefreshToken } from './refreshTokenStorage';
import { TokenPair } from './types';

export type RefreshSessionResult =
  | { ok: true; tokens: TokenPair }
  | { ok: false; reason: 'unauthorized' | 'unavailable' };

function isTokenPair(value: unknown): value is TokenPair {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.accessToken === 'string' &&
    candidate.accessToken.length > 0 &&
    typeof candidate.refreshToken === 'string' &&
    candidate.refreshToken.length > 0
  );
}

export async function refreshSession(): Promise<RefreshSessionResult> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) {
    return { ok: false, reason: 'unauthorized' };
  }

  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!baseUrl) {
    return { ok: false, reason: 'unavailable' };
  }

  try {
    const response = await fetch(`${baseUrl}/auth/refresh`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${refreshToken}` },
    });

    if (response.status === 401) {
      return { ok: false, reason: 'unauthorized' };
    }

    if (!response.ok) {
      return { ok: false, reason: 'unavailable' };
    }

    const data: unknown = await response.json();
    if (!isTokenPair(data)) {
      return { ok: false, reason: 'unavailable' };
    }

    return { ok: true, tokens: data };
  } catch {
    return { ok: false, reason: 'unavailable' };
  }
}
