export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

export type AuthStatus =
  'initializing' | 'anonymous' | 'authenticated' | 'unavailable';
