import { beforeEach, afterEach, describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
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
    useArchiveResourceMutation: vi.fn().mockReturnValue([vi.fn(), { isLoading: false }]),
  };
});

function renderForm(element = <ResourceForm />, initialPath = '/') {
  const router = createMemoryRouter(
    [
      { path: '/', element },
      { path: '/admin/edit/:id', element },
      { path: '/admin', element: <div>Admin List</div> },
      { path: '/other', element: <div>Other</div> },
    ],
    { initialEntries: [initialPath] },
  );
  const view = render(
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>,
  );
  return { router, ...view };
}

describe('R-T04: Валідація форми товару', () => {
  beforeEach(() => {
    vi.mocked(apiSlice.useGetCategoriesQuery).mockReturnValue({
      data: { items: [{ id: 'cat-01', name: 'Побут' }] },
      isLoading: false,
      isError: false,
    } as any);
    vi.mocked(apiSlice.useCreateResourceMutation).mockReturnValue([vi.fn(), { isLoading: false }] as any);
    vi.mocked(apiSlice.useUpdateResourceMutation).mockReturnValue([vi.fn(), { isLoading: false }] as any);
    vi.mocked(apiSlice.useArchiveResourceMutation).mockReturnValue([vi.fn(), { isLoading: false }] as any);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('показує помилку, якщо SKU занадто короткий', async () => {
    renderForm();

    fireEvent.change(screen.getByLabelText('SKU (Артикул)'), { target: { value: 'ab' } });
    fireEvent.click(screen.getByText('Зберегти товар'));

    expect(await screen.findByText('Артикул має містити від 3 до 30 символів.')).toBeInTheDocument();
  });

  it('validates currency precision and requires an integer stock count', async () => {
    const trigger = vi.fn();
    vi.mocked(apiSlice.useCreateResourceMutation).mockReturnValue([trigger, { isLoading: false }] as any);

    renderForm();

    fireEvent.change(screen.getByLabelText('Назва'), { target: { value: 'Нова річ' } });
    fireEvent.change(screen.getByLabelText('Категорія'), { target: { value: 'cat-01' } });
    fireEvent.change(screen.getByLabelText('Ціна (грн)'), { target: { value: '1.999' } });
    fireEvent.change(screen.getByLabelText('Доступний залишок (шт)'), { target: { value: '1.5' } });
    fireEvent.change(screen.getByLabelText('SKU (Артикул)'), { target: { value: 'NEW-01' } });
    fireEvent.change(screen.getByLabelText('Бренд'), { target: { value: 'Brand' } });
    fireEvent.click(screen.getByRole('button', { name: 'Зберегти товар' }));

    expect(await screen.findByText(
      'Вкажіть ціну від 0 до 1 000 000 грн із не більше ніж двома знаками після коми.',
    )).toBeInTheDocument();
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
    const trigger = vi.fn().mockReturnValue({ unwrap: () => Promise.reject(apiError) });
    vi.mocked(apiSlice.useCreateResourceMutation).mockReturnValue([
      trigger,
      { isLoading: false, error: apiError },
    ] as any);

    const { router } = renderForm();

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

describe('R-T05: Захист від втрати незбережених змін', () => {
  beforeEach(() => {
    vi.mocked(apiSlice.useGetCategoriesQuery).mockReturnValue({
      data: { items: [{ id: 'cat-01', name: 'Побут' }] },
      isLoading: false,
      isError: false,
    } as any);
    vi.mocked(apiSlice.useCreateResourceMutation).mockReturnValue([vi.fn(), { isLoading: false }] as any);
    vi.mocked(apiSlice.useUpdateResourceMutation).mockReturnValue([vi.fn(), { isLoading: false }] as any);
    vi.mocked(apiSlice.useArchiveResourceMutation).mockReturnValue([vi.fn(), { isLoading: false }] as any);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('чиста форма не блокує навігацію', async () => {
    const confirmSpy = vi.spyOn(window, 'confirm');
    const { router } = renderForm();

    await act(async () => {
      await router.navigate('/other');
    });

    expect(confirmSpy).not.toHaveBeenCalled();
    expect(router.state.location.pathname).toBe('/other');
  });

  it('змінена форма показує confirm і блокує навігацію при скасуванні', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(false);
    const { router } = renderForm();

    fireEvent.change(screen.getByLabelText('Назва'), { target: { value: 'Змінено' } });

    await act(async () => {
      await router.navigate('/other');
    });

    await waitFor(() =>
      expect(window.confirm).toHaveBeenCalledWith(
        'Є незбережені зміни. Ви справді хочете залишити сторінку?',
      ),
    );
    expect(router.state.location.pathname).toBe('/');
  });

  it('змінена форма дозволяє навігацію при підтвердженні', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    const { router } = renderForm();

    fireEvent.change(screen.getByLabelText('Назва'), { target: { value: 'Змінено' } });

    await act(async () => {
      await router.navigate('/other');
    });

    await waitFor(() => expect(router.state.location.pathname).toBe('/other'));
  });

  it('підписується на beforeunload коли форма змінена і знімає підписку після очищення', async () => {
    const addSpy = vi.spyOn(window, 'addEventListener');
    const removeSpy = vi.spyOn(window, 'removeEventListener');

    const { unmount } = renderForm();

    fireEvent.change(screen.getByLabelText('Назва'), { target: { value: 'Змінено' } });
    await waitFor(() =>
      expect(addSpy).toHaveBeenCalledWith('beforeunload', expect.any(Function)),
    );

    unmount();
    expect(removeSpy).toHaveBeenCalledWith('beforeunload', expect.any(Function));
  });

  it('після успішного збереження навігація не блокується', async () => {
    const confirmSpy = vi.spyOn(window, 'confirm');
    const trigger = vi.fn().mockReturnValue({ unwrap: () => Promise.resolve({}) });
    vi.mocked(apiSlice.useUpdateResourceMutation).mockReturnValue([trigger, { isLoading: false }] as any);

    const { router } = renderForm(
      <ResourceForm
        mode="edit"
        resourceId="res-01"
        version={1}
        initialValues={{
          title: 'Старий товар',
          categoryId: 'cat-01',
          price: '10.00',
          stock: 5,
          sku: 'SKU-001',
          brand: 'Brand',
        }}
      />,
      '/admin/edit/res-01',
    );

    fireEvent.change(screen.getByLabelText('Назва'), { target: { value: 'Новий товар' } });
    fireEvent.click(screen.getByRole('button', { name: 'Зберегти товар' }));

    await waitFor(() => expect(trigger).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(router.state.location.pathname).toBe('/admin'));
    expect(confirmSpy).not.toHaveBeenCalled();
  });
});

describe('R-T06: Автофокус на першому невалідному полі через useRef', () => {
  beforeEach(() => {
    vi.mocked(apiSlice.useGetCategoriesQuery).mockReturnValue({
      data: { items: [{ id: 'cat-01', name: 'Побут' }] },
      isLoading: false,
      isError: false,
    } as any);
    vi.mocked(apiSlice.useCreateResourceMutation).mockReturnValue([vi.fn(), { isLoading: false }] as any);
    vi.mocked(apiSlice.useUpdateResourceMutation).mockReturnValue([vi.fn(), { isLoading: false }] as any);
    vi.mocked(apiSlice.useArchiveResourceMutation).mockReturnValue([vi.fn(), { isLoading: false }] as any);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('переводить фокус на перше невалідне поле (SKU) та зберігає введені значення', async () => {
    renderForm();

    fireEvent.change(screen.getByLabelText('Назва'), { target: { value: 'Тестовий товар' } });
    fireEvent.change(screen.getByLabelText('Категорія'), { target: { value: 'cat-01' } });
    fireEvent.change(screen.getByLabelText('Ціна (грн)'), { target: { value: '25.50' } });
    fireEvent.change(screen.getByLabelText('Доступний залишок (шт)'), { target: { value: '4' } });
    fireEvent.change(screen.getByLabelText('SKU (Артикул)'), { target: { value: 'ab' } });
    fireEvent.change(screen.getByLabelText('Бренд'), { target: { value: '' } });

    fireEvent.click(screen.getByRole('button', { name: 'Зберегти товар' }));

    expect(await screen.findByText('Артикул має містити від 3 до 30 символів.')).toBeInTheDocument();
    const skuInput = screen.getByLabelText('SKU (Артикул)');
    expect(skuInput).toHaveFocus();
    expect(skuInput).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('Назва')).toHaveValue('Тестовий товар');
    expect(screen.getByLabelText('Ціна (грн)')).toHaveValue(25.5);
  });

  it('обирає верхнє поле у порядку DOM, коли невалідних полів декілька', async () => {
    renderForm();

    fireEvent.change(screen.getByLabelText('Назва'), { target: { value: 'А' } });
    fireEvent.change(screen.getByLabelText('SKU (Артикул)'), { target: { value: 'ab' } });

    fireEvent.click(screen.getByRole('button', { name: 'Зберегти товар' }));

    expect(await screen.findByText('Назва має містити від 2 до 120 символів.')).toBeInTheDocument();
    expect(screen.getByLabelText('Назва')).toHaveFocus();
  });

  it('переводить фокус на поле SKU при серверній помилці валідації details.sku', async () => {
    const apiError = {
      status: 400,
      data: {
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Перевірте поля.',
          fields: {
            'details.sku': 'Артикул вже зайнятий.',
          },
        },
      },
    };
    const trigger = vi.fn().mockReturnValue({ unwrap: () => Promise.reject(apiError) });
    vi.mocked(apiSlice.useCreateResourceMutation).mockReturnValue([trigger, { isLoading: false }] as any);

    renderForm();

    fireEvent.change(screen.getByLabelText('Назва'), { target: { value: 'Товар' } });
    fireEvent.change(screen.getByLabelText('Категорія'), { target: { value: 'cat-01' } });
    fireEvent.change(screen.getByLabelText('Ціна (грн)'), { target: { value: '15.00' } });
    fireEvent.change(screen.getByLabelText('Доступний залишок (шт)'), { target: { value: '2' } });
    fireEvent.change(screen.getByLabelText('SKU (Артикул)'), { target: { value: 'DUP-01' } });
    fireEvent.change(screen.getByLabelText('Бренд'), { target: { value: 'Brand' } });

    fireEvent.click(screen.getByRole('button', { name: 'Зберегти товар' }));

    expect(await screen.findByText('Артикул вже зайнятий.')).toBeInTheDocument();
    expect(screen.getByLabelText('SKU (Артикул)')).toHaveFocus();
  });
});