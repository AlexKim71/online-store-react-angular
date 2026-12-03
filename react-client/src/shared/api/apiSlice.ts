import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { DemoRole } from '../../features/auth/demoRoleSlice';
import type { Category, CreateResourceInput, Resource, Request, Summary } from './types';
import { API_BASE_URL } from './config';

const DEMO_MUTATION_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

function isDemoMutation(args: string | FetchArgs): boolean {
  if (typeof args === 'string') return false;
  const method = (args.method ?? 'GET').toUpperCase();
  return DEMO_MUTATION_METHODS.has(method);
}

const rawBaseQuery = fetchBaseQuery({ baseUrl: API_BASE_URL });

const demoRoleBaseQuery: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const state = api.getState() as { demoRole?: { role?: DemoRole } };
  const role = state.demoRole?.role ?? 'viewer';
  if (isDemoMutation(args)) {
    const request = { ...(typeof args === 'string' ? { url: args } : args) };
    const headers = new Headers(request.headers as HeadersInit);
    headers.delete('X-Demo-Role');
    if (role === 'editor') {
      headers.set('X-Demo-Role', 'editor');
    }
    request.headers = headers;
    return rawBaseQuery(request, api, extraOptions);
  }

  return rawBaseQuery(args, api, extraOptions);
};

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: demoRoleBaseQuery,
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
      }),
      invalidatesTags: (_, __, { id }) => [{ type: 'Resource', id }, 'Resource', 'Summary'],
    }),
    createResource: builder.mutation<Resource, CreateResourceInput>({
      query: (body) => ({
        url: '/resources',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Resource', 'Summary'],
    }),
    archiveResource: builder.mutation<Resource, string>({
      query: (id) => ({
        url: `/resources/${id}`,
        method: 'DELETE',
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
