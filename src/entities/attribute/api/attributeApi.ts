import { baseApi } from '@shared/api';

import {
  Attribute,
  AttributeCategory,
  CreateAttributeParams,
  DeleteAttributeParams,
  ListAttributesParams,
  PaginatedAttributes,
  UpdateAttributeParams,
} from '../model/types';

const ATTRIBUTE_CATEGORIES_BASE_URL = '/attribute-categories';
const ATTRIBUTES_BASE_URL = '/attributes';
const DEFAULT_LIMIT = 10;

export const attributeApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listAttributeCategories: build.query<AttributeCategory[], void>({
      query: () => ({
        url: ATTRIBUTE_CATEGORIES_BASE_URL,
        method: 'GET',
      }),
      providesTags: [{ type: 'AttributeCategory', id: 'LIST' }],
    }),
    listAttributes: build.infiniteQuery<
      PaginatedAttributes,
      ListAttributesParams,
      number
    >({
      infiniteQueryOptions: {
        initialPageParam: 1,
        getNextPageParam: (lastPage) =>
          lastPage.page >= lastPage.totalPages ? undefined : lastPage.page + 1,
      },
      query: ({ queryArg, pageParam }) => ({
        url: ATTRIBUTES_BASE_URL,
        method: 'GET',
        params: {
          ...queryArg,
          page: pageParam,
          limit: queryArg.limit ?? DEFAULT_LIMIT,
          ...(queryArg.recentlyUsed !== undefined
            ? { recentlyUsed: queryArg.recentlyUsed ? 'true' : 'false' }
            : {}),
        },
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.pages.flatMap((page) =>
                page.items.map((attribute) => ({
                  type: 'Attribute' as const,
                  id: attribute.id,
                })),
              ),
              { type: 'Attribute', id: 'LIST' },
            ]
          : [{ type: 'Attribute', id: 'LIST' }],
    }),
    getAttribute: build.query<Attribute, string>({
      query: (id) => ({
        url: `${ATTRIBUTES_BASE_URL}/${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'Attribute', id }],
    }),
    createAttribute: build.mutation<Attribute, CreateAttributeParams>({
      query: (body) => ({
        url: ATTRIBUTES_BASE_URL,
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'Attribute', id: 'LIST' }],
    }),
    updateAttribute: build.mutation<Attribute, UpdateAttributeParams>({
      query: ({ id, ...body }) => ({
        url: `${ATTRIBUTES_BASE_URL}/${id}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Attribute', id },
        { type: 'Attribute', id: 'LIST' },
      ],
    }),
    deleteAttribute: build.mutation<void, DeleteAttributeParams>({
      query: ({ id }) => ({
        url: `${ATTRIBUTES_BASE_URL}/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Attribute', id },
        { type: 'Attribute', id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useListAttributeCategoriesQuery,
  useListAttributesInfiniteQuery,
  useGetAttributeQuery,
  useCreateAttributeMutation,
  useUpdateAttributeMutation,
  useDeleteAttributeMutation,
} = attributeApi;
