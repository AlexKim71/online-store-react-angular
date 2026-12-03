import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, it, expect, vi } from 'vitest';
import { Catalog } from './Catalog';
import * as apiSlice from '../../shared/api/apiSlice';
import { Provider } from 'react-redux';
import { store } from '../../app/store';
import { MemoryRouter } from 'react-router-dom';

vi.mock('../../shared/api/apiSlice', async (importOriginal) => {
  const actual = await importOriginal<typeof apiSlice>();
  return {
    ...actual,
    useGetResourcesQuery: vi.fn(),
    useGetCategoriesQuery: vi.fn().mockReturnValue({ data: { items: [] } }),
  };
});

describe('R-T01: Рендеринг каталогу', () => {
  beforeEach(() => {
    vi.mocked(apiSlice.useGetResourcesQuery).mockReset();
    vi.mocked(apiSlice.useGetCategoriesQuery).mockReturnValue({
      data: { items: [{ id: 'cat-01', name: 'Побут' }] },
      currentData: { items: [{ id: 'cat-01', name: 'Побут' }] },
    } as any);
  });

  it('відображає картки товарів при успішному завантаженні', () => {
    vi.mocked(apiSlice.useGetResourcesQuery).mockReturnValue({
      data: {
        items: [{
          id: 'res-1', title: 'Тестовий товар', details: { sku: 'SKU-123', brand: 'TestBrand' },
          priceMinor: 15000, available: 10, categoryId: 'cat-1', description: '', isActive: true, version: 1, tags: []
        }],
        total: 1
      },
      currentData: {
        items: [{
          id: 'res-1', title: 'Тестовий товар', details: { sku: 'SKU-123', brand: 'TestBrand' },
          priceMinor: 15000, available: 10, categoryId: 'cat-1', description: '', isActive: true, version: 1, tags: []
        }],
        total: 1
      },
      isLoading: false,
      isError: false,
    } as any);

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Catalog />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('Тестовий товар')).toBeInTheDocument();
    expect(screen.getByText(/SKU-123/)).toBeInTheDocument();
  });

  it('serializes the submitted variant filters and resets pagination in the URL query', async () => {
    vi.mocked(apiSlice.useGetResourcesQuery).mockReturnValue({
      data: { items: [], total: 0 },
      isLoading: false,
      isError: false,
    } as any);

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/catalog?page=4']}>
          <Catalog />
        </MemoryRouter>
      </Provider>,
    );

    fireEvent.change(screen.getByLabelText('Категорія'), { target: { value: 'cat-01' } });
    fireEvent.change(screen.getByLabelText('Ціна від (грн)'), { target: { value: '10.25' } });
    fireEvent.change(screen.getByLabelText('Ціна до (грн)'), { target: { value: '50' } });
    fireEvent.change(screen.getByLabelText('Мінімальний залишок (N)'), { target: { value: '3' } });
    fireEvent.click(screen.getByRole('button', { name: 'Застосувати фільтри' }));

    await waitFor(() => {
      const latestQuery = vi.mocked(apiSlice.useGetResourcesQuery).mock.calls.at(-1)?.[0] ?? '';
      expect(latestQuery).toContain('categoryId=cat-01');
      expect(latestQuery).toContain('minPriceMinor=1025');
      expect(latestQuery).toContain('maxPriceMinor=5000');
      expect(latestQuery).toContain('minAvailable=3');
      expect(latestQuery).toContain('page=1');
      expect(latestQuery).toContain('sort=priceAsc');
    });
  });

  it('does not render a previous query result while the current query is still loading', () => {
    vi.mocked(apiSlice.useGetResourcesQuery).mockReturnValue({
      data: {
        items: [{
          id: 'res-old', title: 'Застарілий результат', details: { sku: 'OLD', brand: 'Old' },
          priceMinor: 100, available: 1, categoryId: 'cat-01', description: '', isActive: true, version: 1, tags: []
        }],
        total: 1,
      },
      currentData: undefined,
      isLoading: false,
      isFetching: true,
      isError: false,
    } as any);

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Catalog />
        </MemoryRouter>
      </Provider>,
    );

    expect(screen.getByText('Оновлення результатів…')).toBeInTheDocument();
    expect(screen.queryByText('Застарілий результат')).not.toBeInTheDocument();
  });

  it('offers retry after an HTTP 500 response', () => {
    const refetch = vi.fn();
    vi.mocked(apiSlice.useGetResourcesQuery).mockReturnValue({
      currentData: undefined,
      isLoading: false,
      isFetching: false,
      isError: true,
      error: { status: 500, data: { error: { code: 'DEMO_FAILURE' } } },
      refetch,
    } as any);

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Catalog />
        </MemoryRouter>
      </Provider>,
    );

    expect(screen.getByText('Помилка завантаження каталогу: HTTP 500')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Спробувати ще раз' }));
    expect(refetch).toHaveBeenCalledOnce();
  });
});
