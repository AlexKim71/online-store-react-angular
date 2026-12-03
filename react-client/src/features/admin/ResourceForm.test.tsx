import { beforeEach, describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { ResourceForm } from './ResourceForm';
import { store } from '../../app/store';
import * as apiSlice from '../../shared/api/apiSlice';

vi.mock('../../shared/api/apiSlice', async (importOriginal) => {
  const actual = await importOriginal<typeof apiSlice>();
  return {
    ...actual,
    useGetCategoriesQuery: vi.fn().mockReturnValue({ data: { items: [] } }),
    useCreateResourceMutation: vi.fn().mockReturnValue([vi.fn(), { isLoading: false }]),
    useUpdateResourceMutation: vi.fn().mockReturnValue([vi.fn(), { isLoading: false }]),
  };
});

describe('R-T04: Валідація форми товару', () => {
  beforeEach(() => {
    vi.mocked(apiSlice.useGetCategoriesQuery).mockReturnValue({
      data: { items: [{ id: 'cat-01', name: 'Побут' }] },
      isLoading: false,
      isError: false,
    } as any);
  });

  it('показує помилку, якщо SKU занадто короткий', async () => {
    const router = createMemoryRouter([
      { path: '/', element: <ResourceForm /> },
    ]);

    render(<Provider store={store}><RouterProvider router={router} /></Provider>);

    const skuInput = screen.getByLabelText('SKU (Артикул)');
    const submitBtn = screen.getByText('Зберегти товар');

    // Вводимо некоректний SKU.
    fireEvent.change(skuInput, { target: { value: 'ab' } });
    fireEvent.click(submitBtn);

    expect(await screen.findByText('Артикул має містити від 3 до 30 символів.')).toBeInTheDocument();
  });

  it('validates currency precision and requires an integer stock count', async () => {
    const trigger = vi.fn();
    vi.mocked(apiSlice.useCreateResourceMutation).mockReturnValue([
      trigger,
      { isLoading: false },
    ] as any);
    const router = createMemoryRouter([{ path: '/', element: <ResourceForm /> }]);

    render(<Provider store={store}><RouterProvider router={router} /></Provider>);

    fireEvent.change(screen.getByLabelText('Назва'), { target: { value: 'Нова річ' } });
    fireEvent.change(screen.getByLabelText('Категорія'), { target: { value: 'cat-01' } });
    fireEvent.change(screen.getByLabelText('Ціна (грн)'), { target: { value: '1.999' } });
    fireEvent.change(screen.getByLabelText('Доступний залишок (шт)'), { target: { value: '1.5' } });
    fireEvent.change(screen.getByLabelText('SKU (Артикул)'), { target: { value: 'NEW-01' } });
    fireEvent.change(screen.getByLabelText('Бренд'), { target: { value: 'Brand' } });
    fireEvent.click(screen.getByRole('button', { name: 'Зберегти товар' }));

    expect(await screen.findByText((
      'Вкажіть ціну від 0 до 1 000 000 грн із не більше ніж двома знаками після коми.'
    ))).toBeInTheDocument();
    expect(screen.getByText('Залишок має бути цілим числом від 0 до 10000.')).toBeInTheDocument();
    expect(trigger).not.toHaveBeenCalled();
  });

  it('keeps entered values and shows an API field error after a rejected save', async () => {
    const apiError = {
      status: 400,
      data: {
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Перевірте поля.',
          fields: {
            'details.sku': 'Такий артикул уже існує.',
            priceMinor: 'Невірна ціна.',
            available: 'Невірний залишок.',
          },
        },
      },
    };
    const trigger = vi.fn().mockReturnValue({
      unwrap: () => Promise.reject(apiError),
    });
    vi.mocked(apiSlice.useCreateResourceMutation).mockReturnValue([
      trigger,
      { isLoading: false, error: apiError },
    ] as any);
    const router = createMemoryRouter([{ path: '/', element: <ResourceForm /> }]);

    render(<Provider store={store}><RouterProvider router={router} /></Provider>);

    fireEvent.change(screen.getByLabelText('Назва'), { target: { value: 'Нова річ' } });
    fireEvent.change(screen.getByLabelText('Категорія'), { target: { value: 'cat-01' } });
    fireEvent.change(screen.getByLabelText('Ціна (грн)'), { target: { value: '12.34' } });
    fireEvent.change(screen.getByLabelText('Доступний залишок (шт)'), { target: { value: '7' } });
    fireEvent.change(screen.getByLabelText('SKU (Артикул)'), { target: { value: 'NEW-01' } });
    fireEvent.change(screen.getByLabelText('Бренд'), { target: { value: 'Brand' } });
    fireEvent.click(screen.getByRole('button', { name: 'Зберегти товар' }));

    expect(await screen.findByText('Такий артикул уже існує.')).toBeInTheDocument();
    expect(screen.getByText('Невірна ціна.')).toBeInTheDocument();
    expect(screen.getByText('Невірний залишок.')).toBeInTheDocument();
    expect(screen.getByLabelText('Назва')).toHaveValue('Нова річ');
    expect(screen.getByLabelText('SKU (Артикул)')).toHaveValue('NEW-01');
    expect(trigger).toHaveBeenCalledTimes(1);
    expect(trigger).toHaveBeenCalledWith({
      title: 'Нова річ',
      categoryId: 'cat-01',
      priceMinor: 1234,
      available: 7,
      details: { sku: 'NEW-01', brand: 'Brand' },
    });
    await waitFor(() => expect(router.state.location.pathname).toBe('/'));
  });
});
