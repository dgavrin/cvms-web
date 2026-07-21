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
  credentials: 'include',
});

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: async (args, api, extra) => {
    const result = await baseQuery(args, api, extra);
    return result;
  },
  endpoints: () => ({}),
  tagTypes: ['User'],
});

export const healthApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getHealth: build.query<HealthResponse, void>({
      query: () => '/health',
    }),
  }),
});

export const { useGetHealthQuery } = healthApi;
