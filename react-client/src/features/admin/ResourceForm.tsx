import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useBlocker, useNavigate } from 'react-router-dom';
import {
  useCreateResourceMutation,
  useGetCategoriesQuery,
  useUpdateResourceMutation,
} from '../../shared/api/apiSlice';
import { getApiErrorInfo } from '../../shared/api/errors';
import type { Resource } from '../../shared/api/types';
import { FieldError } from '../../shared/ui/FieldError';
import { StatusPanel } from '../../shared/ui/StatusPanel';

interface Props {
  initialData?: Resource;
  onReloadLatest?: () => Promise<Resource>;
}

type FormFields = 'title' | 'description' | 'categoryId' | 'price' | 'available' | 'sku' | 'brand' | 'tags';

export function ResourceForm({ initialData, onReloadLatest }: Props) {
  const navigate = useNavigate();
  const {
    data: categories,
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
  } = useGetCategoriesQuery();
  const [updateResource, { isLoading: isUpdating, error: updateError }] = useUpdateResourceMutation();
  const [createResource, { isLoading: isCreating, error: createError }] = useCreateResourceMutation();

  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [categoryId, setCategoryId] = useState(initialData?.categoryId || '');
  const [price, setPrice] = useState(initialData ? (initialData.priceMinor / 100).toFixed(2) : '');
  const [available, setAvailable] = useState(initialData?.available.toString() || '');
  const [sku, setSku] = useState(initialData?.details.sku || '');
  const [brand, setBrand] = useState(initialData?.details.brand || '');
  const [tagsText, setTagsText] = useState(initialData?.tags.join('\n') || '');
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FormFields, string>>>({});
  const [serverFieldErrors, setServerFieldErrors] = useState<Record<string, string>>({});
  const [isDirty, setIsDirty] = useState(false);
  const [expectedVersion, setExpectedVersion] = useState(initialData?.version);
  const [latestVersionLoaded, setLatestVersionLoaded] = useState(false);
  const submissionStarted = useRef(false);
  const fieldRefs = useRef<Partial<Record<FormFields, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>>>({});
  const blocker = useBlocker(() => isDirty && !submissionStarted.current);

  const isEdit = !!initialData;
  const isLoading = isUpdating || isCreating;
  const mutationError = updateError || createError;
  const errorInfo = getApiErrorInfo(mutationError);
  const tags = parseTags(tagsText);
  const isVersionConflict = errorInfo.code === 'VERSION_CONFLICT';

  useEffect(() => {
    if (!isDirty || submissionStarted.current) return;
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  const setFieldRef = (field: FormFields) => (
    element: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null,
  ) => {
    fieldRefs.current[field] = element || undefined;
  };

  const validate = () => {
    const errors: Partial<Record<FormFields, string>> = {};
    const titleValue = title.trim();
    const skuValue = sku.trim();
    const brandValue = brand.trim();
    const priceMinor = parsePriceToMinor(price);
    const availableValue = parseInteger(available);

    if (titleValue.length < 2 || titleValue.length > 120) {
      errors.title = 'Назва має містити від 2 до 120 символів.';
    }
    if (description.trim().length > 2000) {
      errors.description = 'Опис має містити не більше 2000 символів.';
    }
    if (!categoryId) errors.categoryId = 'Оберіть категорію.';
    if (priceMinor === null) errors.price = 'Вкажіть ціну від 0 до 1 000 000,00 грн із двома знаками після коми.';
    if (availableValue === null || availableValue < 0 || availableValue > 10_000) {
      errors.available = 'Залишок має бути цілим числом від 0 до 10000.';
    }
    if (skuValue.length < 3 || skuValue.length > 30) {
      errors.sku = 'Артикул має містити від 3 до 30 символів.';
    }
    if (brandValue.length < 1 || brandValue.length > 60) {
      errors.brand = 'Бренд має містити від 1 до 60 символів.';
    }
    if (tags.length > 5) errors.tags = 'Дозволено не більше 5 тегів.';
    else if (tags.some((tag) => tag.length < 1 || tag.length > 24)) {
      errors.tags = 'Кожен тег має містити від 1 до 24 символів.';
    } else if (new Set(tags.map((tag) => tag.toLocaleLowerCase())).size !== tags.length) {
      errors.tags = 'Теги не мають повторюватися без урахування регістру.';
    }

    setFieldErrors(errors);
    setServerFieldErrors({});
    const firstInvalidField = Object.keys(errors)[0] as FormFields | undefined;
    if (firstInvalidField) fieldRefs.current[firstInvalidField]?.focus();
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    const payload = {
      title: title.trim(),
      description: description.trim(),
      categoryId,
      priceMinor: parsePriceToMinor(price)!,
      available: parseInteger(available)!,
      details: { sku: sku.trim(), brand: brand.trim() },
      tags,
      isActive: initialData?.isActive ?? true,
    };

    try {
      if (initialData) {
        await updateResource({
          id: initialData.id,
          expectedVersion: expectedVersion ?? initialData.version,
          body: payload,
        }).unwrap();
      } else {
        await createResource(payload).unwrap();
      }
      submissionStarted.current = true;
      setIsDirty(false);
      navigate('/admin');
    } catch (error) {
      const info = getApiErrorInfo(error);
      setServerFieldErrors(info.fields);
      submissionStarted.current = false;
    }
  };

  const reloadLatest = async () => {
    if (!onReloadLatest) return;
    const latest = await onReloadLatest();
    setExpectedVersion(latest.version);
    setLatestVersionLoaded(true);
    setServerFieldErrors({});
  };

  const serverErrorFor = (...keys: string[]) =>
    keys.map((key) => serverFieldErrors[key]).find(Boolean);

  return (
    <section className="form-panel">
      <h2>{isEdit ? 'Редагування товару' : 'Створення товару'}</h2>
      {initialData && <p>Поточна версія ресурсу: {expectedVersion ?? initialData.version}</p>}
      {isCategoriesLoading && <StatusPanel kind="loading">Завантаження категорій…</StatusPanel>}
      {isCategoriesError && <StatusPanel kind="error">Не вдалося завантажити категорії. Повторіть спробу.</StatusPanel>}
      {mutationError && (
        <StatusPanel kind="error">
          {errorInfo.message}
          {isVersionConflict && (
            <div className="button-row">
              <p>Ваші введені значення залишилися у формі. Перечитайте актуальну версію перед повторним збереженням.</p>
              <button type="button" onClick={() => void reloadLatest()} disabled={!onReloadLatest}>
                Перевірити актуальну версію
              </button>
              {latestVersionLoaded && <p>Завантажено нову версію; перегляньте зміни перед повторним збереженням.</p>}
            </div>
          )}
        </StatusPanel>
      )}

      <form
        onSubmit={handleSubmit}
        onChange={() => setIsDirty(true)}
        noValidate
        className="stacked-form"
      >
        <div className="form-field">
          <label htmlFor="field-title">Назва</label>
          <input
            id="field-title"
            ref={setFieldRef('title')}
            value={title}
            maxLength={120}
            onChange={(event) => setTitle(event.target.value)}
            aria-invalid={!!(fieldErrors.title || serverErrorFor('title'))}
            aria-describedby="field-title-error"
          />
          <FieldError id="field-title-error" message={fieldErrors.title || serverErrorFor('title')} />
        </div>
        <div className="form-field">
          <label htmlFor="field-description">Опис</label>
          <textarea
            id="field-description"
            ref={setFieldRef('description')}
            value={description}
            maxLength={2000}
            onChange={(event) => setDescription(event.target.value)}
            aria-invalid={!!(fieldErrors.description || serverErrorFor('description'))}
            aria-describedby="field-description-error"
          />
          <FieldError id="field-description-error" message={fieldErrors.description || serverErrorFor('description')} />
        </div>
        <div className="form-field">
          <label htmlFor="field-category">Категорія</label>
          <select
            id="field-category"
            ref={setFieldRef('categoryId')}
            value={categoryId}
            onChange={(event) => setCategoryId(event.target.value)}
            aria-invalid={!!(fieldErrors.categoryId || serverErrorFor('categoryId'))}
            aria-describedby="field-category-error"
          >
            <option value="">Оберіть категорію</option>
            {categories?.items.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
          </select>
          <FieldError id="field-category-error" message={fieldErrors.categoryId || serverErrorFor('categoryId')} />
        </div>
        <div className="form-field">
          <label htmlFor="field-price">Ціна (грн)</label>
          <input
            id="field-price"
            type="number"
            min="0"
            max="1000000"
            step="0.01"
            ref={setFieldRef('price')}
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            aria-invalid={!!(fieldErrors.price || serverErrorFor('priceMinor', 'price'))}
            aria-describedby="field-price-error"
          />
          <FieldError id="field-price-error" message={fieldErrors.price || serverErrorFor('priceMinor', 'price')} />
        </div>
        <div className="form-field">
          <label htmlFor="field-available">Доступний залишок (шт)</label>
          <input
            id="field-available"
            type="number"
            min="0"
            max="10000"
            step="1"
            ref={setFieldRef('available')}
            value={available}
            onChange={(event) => setAvailable(event.target.value)}
            aria-invalid={!!(fieldErrors.available || serverErrorFor('available'))}
            aria-describedby="field-available-error"
          />
          <FieldError id="field-available-error" message={fieldErrors.available || serverErrorFor('available')} />
        </div>
        <div className="form-field">
          <label htmlFor="field-sku">SKU (Артикул)</label>
          <input
            id="field-sku"
            ref={setFieldRef('sku')}
            value={sku}
            minLength={3}
            maxLength={30}
            onChange={(event) => setSku(event.target.value)}
            aria-invalid={!!(fieldErrors.sku || serverErrorFor('details.sku', 'sku'))}
            aria-describedby="field-sku-error"
          />
          <FieldError
            id="field-sku-error"
            message={fieldErrors.sku || serverErrorFor('details.sku', 'sku')}
          />
        </div>
        <div className="form-field">
          <label htmlFor="field-brand">Бренд</label>
          <input
            id="field-brand"
            ref={setFieldRef('brand')}
            value={brand}
            maxLength={60}
            onChange={(event) => setBrand(event.target.value)}
            aria-invalid={!!(fieldErrors.brand || serverErrorFor('details.brand', 'brand'))}
            aria-describedby="field-brand-error"
          />
          <FieldError
            id="field-brand-error"
            message={fieldErrors.brand || serverErrorFor('details.brand', 'brand')}
          />
        </div>
        <div className="form-field">
          <label htmlFor="field-tags">Теги (по одному на рядок, максимум 5)</label>
          <textarea
            id="field-tags"
            ref={setFieldRef('tags')}
            value={tagsText}
            onChange={(event) => setTagsText(event.target.value)}
            aria-invalid={!!(fieldErrors.tags || serverErrorFor('tags'))}
            aria-describedby="field-tags-error"
          />
          <FieldError id="field-tags-error" message={fieldErrors.tags || serverErrorFor('tags')} />
        </div>
        <button type="submit" disabled={isLoading || isCategoriesLoading || isCategoriesError}>
          {isLoading ? 'Збереження…' : 'Зберегти товар'}
        </button>
      </form>

      {blocker.state === 'blocked' && (
        <section className="confirm-dialog" role="alertdialog" aria-labelledby="unsaved-heading">
          <h3 id="unsaved-heading">Є незбережені зміни</h3>
          <p>Залишити сторінку без збереження?</p>
          <div className="button-row">
            <button type="button" onClick={() => blocker.proceed()}>Залишити сторінку</button>
            <button type="button" onClick={() => blocker.reset()}>Продовжити редагування</button>
          </div>
        </section>
      )}
    </section>
  );
}

function parsePriceToMinor(value: string): number | null {
  if (!/^(0|[1-9]\d*)(\.\d{1,2})?$/.test(value)) return null;
  const [units, fraction = ''] = value.split('.');
  const result = Number(units) * 100 + Number(fraction.padEnd(2, '0'));
  return Number.isSafeInteger(result) && result <= 100_000_000 ? result : null;
}

function parseInteger(value: string): number | null {
  if (!/^(0|[1-9]\d*)$/.test(value)) return null;
  const result = Number(value);
  return Number.isSafeInteger(result) ? result : null;
}

function parseTags(value: string): string[] {
  return value
    .split(/[\n,]/)
    .map((tag) => tag.trim())
    .filter(Boolean);
}
