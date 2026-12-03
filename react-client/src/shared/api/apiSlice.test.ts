import { configureStore } from '@reduxjs/toolkit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { demoRoleReducer, setDemoRole } from '../../features/auth/demoRoleSlice';
import { apiSlice } from './apiSlice';

const resourceInput = {
  categoryId: 'cat-01',
  title: 'Навчальний ресурс',
  priceMinor: 1234,
  available: 2,
  details: { sku: 'SKU-01', brand: 'Brand' },
};

function createStore() {
  return configureStore({
    reducer: {
      demoRole: demoRoleReducer,
      [apiSlice.reducerPath]: apiSlice.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(apiSlice.middleware),
  });
}

describe('demo role API headers', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('sends the editor header for resource mutations', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ id: 'res-01', ...resourceInput }), {
        status: 201,
        headers: { 'Content-Type': 'application/json' },
      }),
    );
    vi.stubGlobal('fetch', fetchMock);
    const store = createStore();
    store.dispatch(setDemoRole('editor'));

    await store.dispatch(apiSlice.endpoints.createResource.initiate(resourceInput)).unwrap();

    const request = fetchMock.mock.calls[0]?.[0];
    const headers = new Headers(
      request instanceof Request ? request.headers : fetchMock.mock.calls[0]?.[1]?.headers,
    );
    expect(headers.get('X-Demo-Role')).toBe('editor');
  });

  it('omits the editor header for viewer mutations and surfaces the API 403', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({
        error: {
          code: 'DEMO_ROLE_REQUIRED',
          message: 'Для цієї операції потрібна роль editor.',
        },
      }), {
        status: 403,
        headers: { 'Content-Type': 'application/json' },
      }),
    );
    vi.stubGlobal('fetch', fetchMock);
    const store = createStore();

    const result = await store.dispatch(
      apiSlice.endpoints.createResource.initiate(resourceInput),
    );

    const request = fetchMock.mock.calls[0]?.[0];
    const headers = new Headers(
      request instanceof Request ? request.headers : fetchMock.mock.calls[0]?.[1]?.headers,
    );
    expect(headers.has('X-Demo-Role')).toBe(false);
    expect(
      'error' in result && result.error && 'status' in result.error ? result.error.status : null,
    ).toBe(403);
  });
});
