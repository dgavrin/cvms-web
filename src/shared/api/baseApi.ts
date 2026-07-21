import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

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

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL,
  prepareHeaders: (headers) => {
    // TODO: Implement access token retrieval
    const accessToken = '';
    if (accessToken) {
      headers.set('Authorization', `Bearer ${accessToken}`);
    }

    return headers;
  },
});

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: async (args, api, extra) => {
    const result = await baseQuery(args, api, extra);
    return result;
  },
  endpoints: () => ({}),
  tagTypes: [],
});

export const healthApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getHealth: build.query<HealthResponse, void>({
      query: () => '/health',
    }),
  }),
});

export const { useGetHealthQuery } = healthApi;
