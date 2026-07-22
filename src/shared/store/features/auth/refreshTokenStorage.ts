const REFRESH_TOKEN_KEY = 'cvms.refreshToken';

function canUseSessionStorage(): boolean {
  return typeof window !== 'undefined' && typeof sessionStorage !== 'undefined';
}

export function getRefreshToken(): string | null {
  if (!canUseSessionStorage()) {
    return null;
  }

  return sessionStorage.getItem(REFRESH_TOKEN_KEY);
}

export function setRefreshToken(token: string): void {
  if (!canUseSessionStorage()) {
    return;
  }

  sessionStorage.setItem(REFRESH_TOKEN_KEY, token);
}

export function clearRefreshToken(): void {
  if (!canUseSessionStorage()) {
    return;
  }

  sessionStorage.removeItem(REFRESH_TOKEN_KEY);
}
