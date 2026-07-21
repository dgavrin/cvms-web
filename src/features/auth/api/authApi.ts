import { User } from '@entities/user';
import { baseApi } from '@shared/api';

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
  }),
});

export const { useGetMeQuery, useLazyGetMeQuery, useLogoutMutation } = authApi;
