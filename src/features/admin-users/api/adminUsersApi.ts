import {
  DeleteUserParams,
  ListUsersParams,
  PaginatedUsers,
  UpdateUserRoleParams,
  UpdateUserStatusParams,
} from '@entities/user';
import { baseApi } from '@shared/api';

const BASE_URL = '/admin/users';
const DEFAULT_LIMIT = 10;

export const adminUsersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listUsers: build.infiniteQuery<PaginatedUsers, ListUsersParams, number>({
      infiniteQueryOptions: {
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
          if (lastPage.totalPages === lastPage.page) {
            return undefined;
          }

          return lastPage.page + 1;
        },
      },
      query: ({ queryArg, pageParam }) => ({
        url: BASE_URL,
        method: 'GET',
        params: {
          page: pageParam,
          limit: queryArg.limit ?? DEFAULT_LIMIT,
        },
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.pages.flatMap((page) =>
                page.items.map((user) => ({
                  type: 'AdminUser' as const,
                  id: user.id,
                })),
              ),
              { type: 'AdminUser' as const, id: 'LIST' },
            ]
          : [{ type: 'AdminUser' as const, id: 'LIST' }],
    }),
    updateUserStatus: build.mutation<void, UpdateUserStatusParams>({
      query: ({ id, status }) => ({
        url: `${BASE_URL}/${id}/status`,
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'AdminUser' as const, id },
        { type: 'AdminUser' as const, id: 'LIST' },
      ],
    }),
    updateUserRole: build.mutation<void, UpdateUserRoleParams>({
      query: ({ id, role }) => ({
        url: `${BASE_URL}/${id}/role`,
        method: 'PATCH',
        body: { role },
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'AdminUser' as const, id },
        { type: 'AdminUser' as const, id: 'LIST' },
      ],
    }),
    deleteUser: build.mutation<void, DeleteUserParams>({
      query: ({ id }) => ({
        url: `${BASE_URL}/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'AdminUser' as const, id },
        { type: 'AdminUser' as const, id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useListUsersInfiniteQuery,
  useUpdateUserStatusMutation,
  useUpdateUserRoleMutation,
  useDeleteUserMutation,
} = adminUsersApi;
