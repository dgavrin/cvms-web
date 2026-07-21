import { User } from '@entities/user';
import { baseApi } from '@shared/api';

const BASE_URL = '/auth';

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getMe: build.query<User, void>({
      query: () => `${BASE_URL}/me`,
      providesTags: ['User'],
    }),
  }),
});

export const { useGetMeQuery, useLazyGetMeQuery } = authApi;
