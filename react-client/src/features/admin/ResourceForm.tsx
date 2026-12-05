import { useState, useEffect, useRef, type FormEvent } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useBlocker } from 'react-router-dom';
import {
  useArchiveResourceMutation,
  useCreateResourceMutation,
  useGetCategoriesQuery,
  useUpdateResourceMutation,
} from '../../shared/api/apiSlice';
import { selectIsEditor } from '../auth/demoRoleSlice';

const MAX_PRICE_MINOR = 100_000_000;
const MAX_AVAILABLE = 10_000;
const PRICE_ERROR_MESSAGE =
  'Вкажіть ціну від 0 до 1 000 000 грн із не більше ніж двома знаками після коми.';

function parsePriceMinor(value: string): number | null {
  const trimmed = value.trim();
  const match = /^(\d+)(?:\.(\d{1,2}))?$/.exec(trimmed);
  if (!match) return null;

  const priceMinor = Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'));
  return Number.isSafeInteger(priceMinor) && priceMinor <= MAX_PRICE_MINOR
    ? priceMinor
    : null;
}

export interface ResourceFormProps {
  mode?: 'create' | 'edit';
  resourceId?: string;
  version?: number;
  initialValues?: {
    title?: string;
    categoryId?: string;
    price?: number | string;
    stock?: number | string;
    sku?: string;
    brand?: string;
  };
}

interface FieldErrors {
  title?: string;
  categoryId?: string;
  price?: string;
  stock?: string;
  sku?: string;
  brand?: string;
  form?: string;
}

type FocusableFieldKey = keyof Omit<FieldErrors, 'form'>;

const FIELD_ORDER: FocusableFieldKey[] = [
  'title',
  'categoryId',
  'price',
  'stock',
  'sku',
  'brand',
];

export function ResourceForm({
  mode = 'create',
  resourceId,
  version,
  initialValues,
}: ResourceFormProps) {
  const navigate = useNavigate();
  const isEditor = useSelector(selectIsEditor);

  const initialTitle = initialValues?.title ?? '';
  const initialCategoryId = initialValues?.categoryId ?? '';
  const initialPrice =
    initialValues?.price !== undefined ? String(initialValues.price) : '';
  const initialStock =
    initialValues?.stock !== undefined ? String(initialValues.stock) : '';
  const initialSku = initialValues?.sku ?? '';
  const initialBrand = initialValues?.brand ?? '';

  const [title, setTitle] = useState(initialTitle);
  const [categoryId, setCategoryId] = useState(initialCategoryId);
  const [price, setPrice] = useState(initialPrice);
  const [stock, setStock] = useState(initialStock);
  const [sku, setSku] = useState(initialSku);
  const [brand, setBrand] = useState(initialBrand);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  const savedRef = useRef(false);

  const titleRef = useRef<HTMLInputElement>(null);
  const categoryIdRef = useRef<HTMLSelectElement>(null);
  const priceRef = useRef<HTMLInputElement>(null);
  const stockRef = useRef<HTMLInputElement>(null);
  const skuRef = useRef<HTMLInputElement>(null);
  const brandRef = useRef<HTMLInputElement>(null);

  const fieldRefs: Record<FocusableFieldKey, { current: HTMLElement | null }> = {
    title: titleRef,
    categoryId: categoryIdRef,
    price: priceRef,
    stock: stockRef,
    sku: skuRef,
    brand: brandRef,
  };

  function focusFirstInvalidField(nextErrors: FieldErrors) {
    const firstInvalidKey = FIELD_ORDER.find((key) => Boolean(nextErrors[key]));
    if (firstInvalidKey) {
      fieldRefs[firstInvalidKey].current?.focus();
    }
  }

  const hasChanges =
    title !== initialTitle ||
    categoryId !== initialCategoryId ||
    price !== initialPrice ||
    stock !== initialStock ||
    sku !== initialSku ||
    brand !== initialBrand;

  const isDirty = !isSaved && hasChanges;

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      !savedRef.current &&
      isDirty &&
      currentLocation.pathname !== nextLocation.pathname,
  );

  useEffect(() => {
    if (blocker.state === 'blocked') {
      if (window.confirm('Є незбережені зміни. Ви справді хочете залишити сторінку?')) {
        blocker.proceed();
      } else {
        blocker.reset();
      }
    }
  }, [blocker]);

  useEffect(() => {
    if (!isDirty) return;
    const handler = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [isDirty]);

  const {
    data: categoriesData,
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
    refetch: refetchCategories,
  } = useGetCategoriesQuery();
  const categories = categoriesData?.items ?? [];

  const [createResource, createState] = useCreateResourceMutation();
  const [updateResource, updateState] = useUpdateResourceMutation();
  const [archiveResource, archiveState] = useArchiveResourceMutation();

  const isBusy =
    createState.isLoading || updateState.isLoading || archiveState.isLoading;

  function validate(priceMinor: number | null): FieldErrors {
    const nextErrors: FieldErrors = {};
    const trimmedTitle = title.trim();
    const trimmedSku = sku.trim();
    const trimmedBrand = brand.trim();
    const available = /^\d+$/.test(stock.trim()) ? Number(stock) : NaN;

    if (trimmedTitle.length < 2 || trimmedTitle.length > 120) {
      nextErrors.title = 'Назва має містити від 2 до 120 символів.';
    }
    if (!categories.some((category) => category.id === categoryId)) {
      nextErrors.categoryId = 'Оберіть існуючу категорію.';
    }
    if (priceMinor === null) {
      nextErrors.price = PRICE_ERROR_MESSAGE;
    }
    if (!Number.isSafeInteger(available) || available < 0 || available > MAX_AVAILABLE) {
      nextErrors.stock = 'Залишок має бути цілим числом від 0 до 10000.';
    }
    if (trimmedSku.length < 3 || trimmedSku.length > 30) {
      nextErrors.sku = 'Артикул має містити від 3 до 30 символів.';
    }
    if (trimmedBrand.length < 1 || trimmedBrand.length > 60) {
      nextErrors.brand = 'Назва бренду має містити від 1 до 60 символів.';
    }

    return nextErrors;
  }

  function applyApiError(err: unknown) {
    const nextErrors: FieldErrors = {};
    if (typeof err === 'object' && err !== null) {
      const candidate = err as {
        status?: number;
        data?: {
          code?: string;
          message?: string;
          error?: {
            code?: string;
            message?: string;
            fields?: Record<string, string>;
          };
        };
      };

      const errObj = candidate.data?.error;
      const code = errObj?.code ?? candidate.data?.code;
      const fields = errObj?.fields;

      if (fields) {
        if (fields['details.sku'] || fields.sku) {
          nextErrors.sku = fields['details.sku'] ?? fields.sku;
        }
        if (fields.title || fields.name) {
          nextErrors.title = fields.title ?? fields.name;
        }
        if (fields.categoryId) {
          nextErrors.categoryId = fields.categoryId;
        }
        if (fields.priceMinor || fields.price) {
          nextErrors.price = fields.priceMinor ?? fields.price;
        }
        if (fields.available || fields.stock) {
          nextErrors.stock = fields.available ?? fields.stock;
        }
        if (fields.brand || fields['details.brand']) {
          nextErrors.brand = fields.brand ?? fields['details.brand'];
        }
      }

      if (candidate.status === 403 || code === 'DEMO_ROLE_REQUIRED') {
        const msg =
          errObj?.message ??
          candidate.data?.message ??
          'Для змін потрібен заголовок X-Demo-Role: editor';
        nextErrors.form = `Помилка 403 (${code ?? 'DEMO_ROLE_REQUIRED'}): ${msg}`;
      } else if (!Object.keys(nextErrors).length) {
        nextErrors.form =
          errObj?.message ??
          candidate.data?.message ??
          'Не вдалося зберегти товар.';
      }
    } else {
      nextErrors.form = 'Не вдалося зберегти товар.';
    }

    setErrors(nextErrors);
    focusFirstInvalidField(nextErrors);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});
    setStatusMessage(null);

    const priceMinor = parsePriceMinor(price);
    const validationErrors = validate(priceMinor);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      focusFirstInvalidField(validationErrors);
      return;
    }

    if (priceMinor === null) {
      const nextErrors = { price: PRICE_ERROR_MESSAGE };
      setErrors(nextErrors);
      focusFirstInvalidField(nextErrors);
      return;
    }

    const payload = {
      title: title.trim(),
      categoryId,
      priceMinor,
      available: Number(stock),
      details: {
        sku: sku.trim(),
        brand: brand.trim(),
      },
    };

    try {
      if (mode === 'edit' && resourceId) {
        if (version === undefined) {
          setErrors({ form: 'Не вдалося визначити версію товару. Оновіть сторінку та повторіть спробу.' });
          return;
        }
        await updateResource({ id: resourceId, expectedVersion: version, body: payload }).unwrap();
        setStatusMessage('Товар оновлено.');
      } else {
        await createResource(payload).unwrap();
        setStatusMessage('Товар створено.');
      }
      savedRef.current = true;
      setIsSaved(true);
      navigate('/admin');
    } catch (err) {
      applyApiError(err);
    }
  }

  async function handleArchive() {
    setErrors({});
    setStatusMessage(null);

    if (!resourceId) return;

    try {
      await archiveResource(resourceId).unwrap();
      savedRef.current = true;
      setIsSaved(true);
      setStatusMessage('Товар заархівовано.');
      navigate('/admin');
    } catch (err) {
      applyApiError(err);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="resource-form" noValidate>
      {!isEditor && (
        <div role="alert" className="resource-form__warning">
          Навчальна роль: <strong>viewer</strong>. Для зміни даних у API
          потрібна роль <strong>editor</strong>.
        </div>
      )}

      <div>
        <label htmlFor="resource-title">Назва</label>
        <input
          ref={titleRef}
          id="resource-title"
          name="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isBusy}
          aria-invalid={errors.title ? true : undefined}
          aria-describedby={errors.title ? 'resource-title-error' : undefined}
        />
        {errors.title && (
          <p id="resource-title-error" role="alert">
            {errors.title}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="resource-category">Категорія</label>
        <select
          ref={categoryIdRef}
          id="resource-category"
          name="categoryId"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          disabled={isBusy}
          aria-invalid={errors.categoryId ? true : undefined}
          aria-describedby={errors.categoryId ? 'resource-category-error' : undefined}
        >
          <option value="">Оберіть категорію</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        {errors.categoryId && (
          <p id="resource-category-error" role="alert">
            {errors.categoryId}
          </p>
        )}
      </div>

      {isCategoriesLoading && (
        <p role="status">Завантаження категорій…</p>
      )}
      {isCategoriesError && (
        <div role="alert" className="resource-form__error">
          <p>Не вдалося завантажити категорії.</p>
          <button type="button" onClick={() => refetchCategories()} disabled={isBusy}>
            Повторити
          </button>
        </div>
      )}

      <div>
        <label htmlFor="resource-price">Ціна (грн)</label>
        <input
          ref={priceRef}
          id="resource-price"
          name="price"
          type="number"
          min="0"
          max="1000000"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          disabled={isBusy}
          aria-invalid={errors.price ? true : undefined}
          aria-describedby={errors.price ? 'resource-price-error' : undefined}
        />
        {errors.price && (
          <p id="resource-price-error" role="alert">
            {errors.price}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="resource-stock">Доступний залишок (шт)</label>
        <input
          ref={stockRef}
          id="resource-stock"
          name="stock"
          type="number"
          min="0"
          max={MAX_AVAILABLE}
          step="1"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          disabled={isBusy}
          aria-invalid={errors.stock ? true : undefined}
          aria-describedby={errors.stock ? 'resource-stock-error' : undefined}
        />
        {errors.stock && (
          <p id="resource-stock-error" role="alert">
            {errors.stock}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="resource-sku">SKU (Артикул)</label>
        <input
          ref={skuRef}
          id="resource-sku"
          name="sku"
          type="text"
          value={sku}
          onChange={(e) => setSku(e.target.value)}
          disabled={isBusy}
          aria-invalid={errors.sku ? true : undefined}
          aria-describedby={errors.sku ? 'resource-sku-error' : undefined}
        />
        {errors.sku && (
          <p id="resource-sku-error" role="alert">
            {errors.sku}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="resource-brand">Бренд</label>
        <input
          ref={brandRef}
          id="resource-brand"
          name="brand"
          type="text"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          disabled={isBusy}
          aria-invalid={errors.brand ? true : undefined}
          aria-describedby={errors.brand ? 'resource-brand-error' : undefined}
        />
        {errors.brand && (
          <p id="resource-brand-error" role="alert">
            {errors.brand}
          </p>
        )}
      </div>

      {errors.form && (
        <p role="alert" className="resource-form__error">
          {errors.form}
        </p>
      )}

      {statusMessage && (
        <p role="status" className="resource-form__status">
          {statusMessage}
        </p>
      )}

      <div className="resource-form__actions">
        <button
          type="submit"
          disabled={isBusy || isCategoriesLoading || isCategoriesError}
        >
          Зберегти товар
        </button>

        {mode === 'edit' && resourceId && (
          <button
            type="button"
            onClick={handleArchive}
            disabled={!isEditor || isBusy}
          >
            Архівувати
          </button>
        )}
      </div>
    </form>
  );
}