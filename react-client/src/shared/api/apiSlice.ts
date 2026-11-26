import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Category, Resource, Request, Summary } from './types';
import { API_BASE_URL } from './config';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  tagTypes: ['Resource', 'Request', 'Summary', 'Category'],
  endpoints: (builder) => ({
    getResources: builder.query<{ items: Resource[]; total: number }, string>({
      query: (queryString) => `/resources?${queryString}`,
      providesTags: (result) =>
        result
          ? [...result.items.map(({ id }) => ({ type: 'Resource' as const, id })), { type: 'Resource', id: 'LIST' }]
          : [{ type: 'Resource', id: 'LIST' }],
    }),
    getResourceById: builder.query<Resource, string>({
      query: (id) => `/resources/${id}`,
      providesTags: (_, __, id) => [{ type: 'Resource', id }],
    }),
    getRequests: builder.query<{ items: Request[]; total: number }, void>({
      query: () => '/requests',
      providesTags: (result) =>
        result
          ? [
              ...result.items.map(({ id }) => ({ type: 'Request' as const, id })),
              { type: 'Request', id: 'LIST' },
            ]
          : [{ type: 'Request', id: 'LIST' }],
    }),
    getRequestById: builder.query<Request, string>({
      query: (id) => `/requests/${id}`,
      providesTags: (_, __, id) => [{ type: 'Request', id }],
    }),
    getSummary: builder.query<Summary, void>({
      query: () => '/summary',
      providesTags: ['Summary'],
    }),
    getCategories: builder.query<{ items: Category[] }, void>({
      query: () => '/categories',
      providesTags: ['Category'],
    }),
    createRequest: builder.mutation<Request, { resourceId: string; quantity: number; customerCode: string; idempotencyKey: string }>({
      query: (body) => ({
        url: '/requests',
        method: 'POST',
        body: { resourceId: body.resourceId, quantity: body.quantity, customerCode: body.customerCode },
        headers: { 'Idempotency-Key': body.idempotencyKey },
      }),
      invalidatesTags: ['Request', 'Summary', 'Resource'],
    }),
    cancelRequest: builder.mutation<Request, string>({
      query: (id) => ({
        url: `/requests/${id}/cancel`,
        method: 'POST',
      }),
      invalidatesTags: ['Request', 'Summary', 'Resource'],
    }),
    updateResource: builder.mutation<Resource, { id: string; expectedVersion: number; body: Partial<Resource> }>({
      query: ({ id, expectedVersion, body }) => ({
        url: `/resources/${id}`,
        method: 'PATCH',
        body: { ...body, expectedVersion },
        headers: { 'X-Demo-Role': 'editor' },
      }),
      invalidatesTags: (_, __, { id }) => [{ type: 'Resource', id }, 'Resource', 'Summary'],
    }),
    createResource: builder.mutation<Resource, Partial<Resource>>({
      query: (body) => ({
        url: '/resources',
        method: 'POST',
        body,
        headers: { 'X-Demo-Role': 'editor' },
      }),
      invalidatesTags: ['Resource', 'Summary'],
    }),
    archiveResource: builder.mutation<Resource, string>({
      query: (id) => ({
        url: `/resources/${id}`,
        method: 'DELETE',
        headers: { 'X-Demo-Role': 'editor' },
      }),
      invalidatesTags: (_, __, id) => [
        { type: 'Resource', id },
        { type: 'Resource', id: 'LIST' },
        'Request',
        'Summary',
      ],
    }),
  }),
});

export const {
  useGetResourcesQuery,
  useGetResourceByIdQuery,
  useGetRequestsQuery,
  useGetRequestByIdQuery,
  useGetSummaryQuery,
  useGetCategoriesQuery,
  useCreateRequestMutation,
  useCancelRequestMutation,
  useUpdateResourceMutation,
  useCreateResourceMutation,
  useArchiveResourceMutation,
} = apiSlice;
