import { LoginParams, RegisterParams, User } from '@entities/user';
import { baseApi } from '@shared/api';
import { TokenPair } from '@shared/store';

const BASE_URL = '/auth';

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getMe: build.query<User, void>({
      query: () => ({
        url: `${BASE_URL}/me`,
        method: 'GET',
      }),
      providesTags: ['User'],
    }),
    logout: build.mutation<void, void>({
      query: () => ({
        url: `${BASE_URL}/logout`,
        method: 'POST',
      }),
      invalidatesTags: ['User'],
    }),
    register: build.mutation<TokenPair, RegisterParams>({
      query: (body) => ({
        url: `${BASE_URL}/register`,
        method: 'POST',
        body: {
          ...body,
          email: body.email.trim().toLowerCase(),
        },
      }),
      invalidatesTags: ['User'],
    }),
    login: build.mutation<TokenPair, LoginParams>({
      query: (body) => ({
        url: `${BASE_URL}/login`,
        method: 'POST',
        body: {
          ...body,
          email: body.email.trim().toLowerCase(),
        },
      }),
      invalidatesTags: ['User'],
    }),
  }),
});

export const {
  useGetMeQuery,
  useLogoutMutation,
  useRegisterMutation,
  useLoginMutation,
} = authApi;
