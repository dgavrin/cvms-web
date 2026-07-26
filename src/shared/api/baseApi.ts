import {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
  createApi,
  fetchBaseQuery,
} from '@reduxjs/toolkit/query/react';
import { Mutex } from 'async-mutex';

import {
  applyTokenPair,
  clearAuthTokens,
  setAuthStatus,
} from '@shared/store/features/auth/authSlice';
import { refreshSession } from '@shared/store/features/auth/refreshSession';
import { getRefreshToken } from '@shared/store/features/auth/refreshTokenStorage';
import { RootState } from '@shared/store/store';

export type HealthIndicatorStatus = 'up' | 'down';
export type HealthIndicator = {
  status: HealthIndicatorStatus;
  [key: string]: unknown;
};

export type HealthResponse = {
  status: 'ok' | 'error' | 'shutting_down';
  info?: Record<string, HealthIndicator>;
  error?: Record<string, HealthIndicator>;
  details: Record<string, HealthIndicator>;
};

const mutex = new Mutex();

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL,
  prepareHeaders: (headers, { getState }) => {
    const accessToken = (getState() as RootState).auth.accessToken;
    if (accessToken) {
      headers.set('Authorization', `Bearer ${accessToken}`);
    }

    return headers;
  },
});

function getRequestUrl(args: string | FetchArgs): string {
  return typeof args === 'string' ? args : args.url;
}

function isRefreshRequest(args: string | FetchArgs): boolean {
  return getRequestUrl(args) === '/auth/refresh';
}

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extra) => {
  await mutex.waitForUnlock();
  let result = await baseQuery(args, api, extra);
  if (result.error?.status !== 401 || isRefreshRequest(args)) {
    return result;
  }

  if (!mutex.isLocked()) {
    const release = await mutex.acquire();
    try {
      const refreshToken = getRefreshToken();
      if (!refreshToken) {
        clearAuthTokens(api.dispatch);
        return result;
      }

      const refreshResult = await refreshSession();

      if (refreshResult.ok) {
        applyTokenPair(api.dispatch, refreshResult.tokens);
        result = await baseQuery(args, api, extra);
      } else if (refreshResult.reason === 'unauthorized') {
        clearAuthTokens(api.dispatch);
      } else {
        api.dispatch(setAuthStatus('unavailable'));
        result = {
          error: {
            status: 'CUSTOM_ERROR',
            error: 'AUTH_UNAVAILABLE',
          },
        };
      }
    } finally {
      release();
    }
  } else {
    await mutex.waitForUnlock();
    result = await baseQuery(args, api, extra);
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  endpoints: () => ({}),
  tagTypes: ['User', 'AdminUser', 'Attribute', 'AttributeCategory'],
});

export const healthApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getHealth: build.query<HealthResponse, void>({
      query: () => '/health',
    }),
  }),
});

export const { useGetHealthQuery } = healthApi;
