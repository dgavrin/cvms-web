import { PayloadAction, createSlice } from '@reduxjs/toolkit';

import { clearRefreshToken, setRefreshToken } from './refreshTokenStorage';
import { AuthStatus, TokenPair } from './types';

export interface AuthState {
  accessToken: string | null;
  status: AuthStatus;
}

const initialState: AuthState = {
  accessToken: null,
  status: 'initializing',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAccessToken: (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload;
      state.status = 'authenticated';
    },
    clearAccessToken: (state) => {
      state.accessToken = null;
      state.status = 'anonymous';
    },
    setAuthStatus: (state, action: PayloadAction<AuthStatus>) => {
      state.status = action.payload;
    },
  },
});

export const { setAccessToken, clearAccessToken, setAuthStatus } =
  authSlice.actions;
export const authReducer = authSlice.reducer;

export function applyTokenPair(
  dispatch: (action: ReturnType<typeof setAccessToken>) => void,
  pair: TokenPair,
): void {
  dispatch(setAccessToken(pair.accessToken));
  setRefreshToken(pair.refreshToken);
}

export function clearAuthTokens(
  dispatch: (action: ReturnType<typeof clearAccessToken>) => void,
): void {
  dispatch(clearAccessToken());
  clearRefreshToken();
}
