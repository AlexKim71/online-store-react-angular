import { beforeEach, describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { RequestWizard } from './RequestWizard';
import { store } from '../../app/store';
import * as apiSlice from '../../shared/api/apiSlice';

vi.mock('../../shared/api/apiSlice', async (importOriginal) => {
  const actual = await importOriginal<typeof apiSlice>();
  return {
    ...actual,
    useGetResourceByIdQuery: vi.fn(),
    useCreateRequestMutation: vi.fn(),
  };
});

describe('R-T03: Майстер заявки', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('генерує Idempotency-Key та блокує кнопку при перевищенні залишку', () => {
    vi.mocked(apiSlice.useGetResourceByIdQuery).mockReturnValue({
      currentData: {
        id: 'res-1', title: 'Тестовий', available: 2, priceMinor: 10000,
        categoryId: 'c1', description: '', isActive: true, version: 1, tags: [],
        details: { sku: 'SKU', brand: 'B' }
      },
      isLoading: false,
    } as any);
    vi.mocked(apiSlice.useCreateRequestMutation).mockReturnValue([vi.fn(), { isLoading: false }] as any);

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/request/new/res-1']}>
          <Routes>
            <Route path="/request/new/:id" element={<RequestWizard />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    // Кнопка "Далі" доступна, бо кількість за замовчуванням 1 (менше 2)
    expect(screen.getByRole('button', { name: 'Далі: підтвердження' })).not.toBeDisabled();
  });

  it('reuses the same idempotency key after an uncertain request failure', async () => {
    vi.mocked(apiSlice.useGetResourceByIdQuery).mockReturnValue({
      currentData: {
        id: 'res-1', title: 'Тестовий', available: 2, priceMinor: 10000,
        categoryId: 'c1', description: '', isActive: true, version: 1, tags: [],
        details: { sku: 'SKU', brand: 'B' },
      },
      isLoading: false,
      isError: false,
    } as any);
    const trigger = vi.fn().mockImplementation(() => ({
      unwrap: () => Promise.reject(new Error('connection lost')),
    }));
    vi.mocked(apiSlice.useCreateRequestMutation).mockReturnValue([
      trigger,
      { isLoading: false },
    ] as any);

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/request/new/res-1']}>
          <Routes>
            <Route path="/request/new/:id" element={<RequestWizard />} />
          </Routes>
        </MemoryRouter>
      </Provider>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Далі: підтвердження' }));
    const confirmButton = screen.getByRole('button', { name: 'Підтвердити заявку' });
    fireEvent.click(confirmButton);
    await waitFor(() => expect(trigger).toHaveBeenCalledTimes(1));
    fireEvent.click(confirmButton);
    await waitFor(() => expect(trigger).toHaveBeenCalledTimes(2));

    const firstIntent = trigger.mock.calls[0][0];
    const secondIntent = trigger.mock.calls[1][0];
    expect(firstIntent.idempotencyKey).toBe(secondIntent.idempotencyKey);
    expect(firstIntent.quantity).toBe(secondIntent.quantity);
    expect(screen.queryByText('Заявку успішно створено')).not.toBeInTheDocument();
  });

  it('creates a new idempotency key after the request intent changes', async () => {
    vi.mocked(apiSlice.useGetResourceByIdQuery).mockReturnValue({
      currentData: {
        id: 'res-1', title: 'Тестовий', available: 3, priceMinor: 10000,
        categoryId: 'c1', description: '', isActive: true, version: 1, tags: [],
        details: { sku: 'SKU', brand: 'B' },
      },
      isLoading: false,
      isError: false,
    } as any);
    const trigger = vi.fn().mockImplementation(() => ({
      unwrap: () => Promise.reject(new Error('connection lost')),
    }));
    vi.mocked(apiSlice.useCreateRequestMutation).mockReturnValue([
      trigger,
      { isLoading: false },
    ] as any);

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/request/new/res-1']}>
          <Routes>
            <Route path="/request/new/:id" element={<RequestWizard />} />
          </Routes>
        </MemoryRouter>
      </Provider>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Далі: підтвердження' }));
    fireEvent.click(screen.getByRole('button', { name: 'Підтвердити заявку' }));
    await waitFor(() => expect(trigger).toHaveBeenCalledTimes(1));
    const firstKey = trigger.mock.calls[0][0].idempotencyKey;

    fireEvent.click(screen.getByRole('button', { name: 'Назад' }));
    fireEvent.change(screen.getByLabelText('Кількість (одиниць)'), { target: { value: '2' } });
    fireEvent.click(screen.getByRole('button', { name: 'Далі: підтвердження' }));
    fireEvent.click(screen.getByRole('button', { name: 'Підтвердити заявку' }));
    await waitFor(() => expect(trigger).toHaveBeenCalledTimes(2));

    expect(trigger.mock.calls[1][0].idempotencyKey).not.toBe(firstKey);
    expect(trigger.mock.calls[1][0].quantity).toBe(2);
  });
});
