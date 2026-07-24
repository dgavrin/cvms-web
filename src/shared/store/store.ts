import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query/react';

import { baseApi } from '@shared/api';

import { authReducer } from './features/auth/authSlice';

const REDACTED = '[REDACTED]';

export const makeStore = () => {
  const store = configureStore({
    reducer: {
      auth: authReducer,
      [baseApi.reducerPath]: baseApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(baseApi.middleware),
    devTools: {
      stateSanitizer: (state) => {
        const s = state as {
          auth?: { accessToken: string | null };
        };

        if (!s.auth?.accessToken || process.env.NODE_ENV === 'development') {
          return state;
        }

        return {
          ...state,
          auth: {
            ...s.auth,
            accessToken: REDACTED,
          },
        };
      },
      actionSanitizer: <A extends { type?: string; payload?: unknown }>(
        action: A,
      ): A => {
        if (
          action.type !== 'auth/setAccessToken' ||
          process.env.NODE_ENV === 'development'
        ) {
          return action;
        }
        return {
          ...action,
          payload: REDACTED,
        };
      },
    },
  });

  setupListeners(store.dispatch);
  return store;
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
