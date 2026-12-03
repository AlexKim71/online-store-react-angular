import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useGetResourcesQuery, useGetCategoriesQuery } from '../../shared/api/apiSlice';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { toggleSelection } from './selectionSlice';
import { useDocumentTitle } from '../../shared/hooks/useDocumentTitle';
import { useDebouncedValue } from '../../shared/hooks/useDebouncedValue';
import { ResourceCard } from '../../shared/ui/ResourceCard';
import { StatusPanel } from '../../shared/ui/StatusPanel';

export function Catalog() {
  useDocumentTitle('Каталог товарів');
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useAppDispatch();
  const selectedIds = useAppSelector((state) => state.selection.ids);

  const categoryId = searchParams.get('categoryId') || '';
  const pageSize = 8;
  const page = Math.max(1, Number(searchParams.get('page')) || 1);
  const [draftQuery, setDraftQuery] = useState(searchParams.get('q') || '');
  const [draftFilters, setDraftFilters] = useState(() => ({
    minPrice: minorToMajor(searchParams.get('minPriceMinor')),
    maxPrice: minorToMajor(searchParams.get('maxPriceMinor')),
    minAvailable: searchParams.get('minAvailable') || '',
    sort: searchParams.get('sort') || 'priceAsc',
  }));
  const [filterError, setFilterError] = useState('');
  const debouncedQuery = useDebouncedValue(draftQuery, 300);
  const paramsKey = searchParams.toString();

  useEffect(() => {
    const params = new URLSearchParams(paramsKey);
    setDraftQuery(params.get('q') || '');
    setDraftFilters({
      minPrice: minorToMajor(params.get('minPriceMinor')),
      maxPrice: minorToMajor(params.get('maxPriceMinor')),
      minAvailable: params.get('minAvailable') || '',
      sort: params.get('sort') || 'priceAsc',
    });
  }, [paramsKey]);

  useEffect(() => {
    const currentQuery = searchParams.get('q') || '';
    if (debouncedQuery === currentQuery) return;
    const next = new URLSearchParams(searchParams);
    if (debouncedQuery.trim()) next.set('q', debouncedQuery.trim());
    else next.delete('q');
    next.set('page', '1');
    setSearchParams(next, { replace: true });
  }, [debouncedQuery, searchParams, setSearchParams]);

  const queryString = new URLSearchParams({
    pageSize: String(pageSize),
    page: String(page),
    ...(categoryId && { categoryId }),
    ...(searchParams.get('q') && { q: searchParams.get('q')! }),
    ...(searchParams.get('minPriceMinor') && { minPriceMinor: searchParams.get('minPriceMinor')! }),
    ...(searchParams.get('maxPriceMinor') && { maxPriceMinor: searchParams.get('maxPriceMinor')! }),
    ...(searchParams.get('minAvailable') && { minAvailable: searchParams.get('minAvailable')! }),
    sort: searchParams.get('sort') || 'priceAsc',
  }).toString();

  const { currentData: data, isLoading, isFetching, isError, error, refetch } =
    useGetResourcesQuery(queryString);
  const {
    currentData: categories,
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
    refetch: refetchCategories,
  } = useGetCategoriesQuery();

  const applyFilters = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const minPriceMinor = majorToMinor(draftFilters.minPrice);
    const maxPriceMinor = majorToMinor(draftFilters.maxPrice);
    const minAvailable = parseOptionalInteger(draftFilters.minAvailable);
    if (draftFilters.minPrice && minPriceMinor === null) {
      setFilterError('Вкажіть коректну мінімальну ціну з не більш ніж двома знаками після коми.');
      return;
    }
    if (draftFilters.maxPrice && maxPriceMinor === null) {
      setFilterError('Вкажіть коректну максимальну ціну з не більш ніж двома знаками після коми.');
      return;
    }
    if (minPriceMinor !== null && maxPriceMinor !== null && minPriceMinor > maxPriceMinor) {
      setFilterError('Мінімальна ціна не може перевищувати максимальну.');
      return;
    }
    if (draftFilters.minAvailable && (minAvailable === null || minAvailable < 1)) {
      setFilterError('Мінімальний залишок має бути додатним цілим числом.');
      return;
    }

    setFilterError('');
    const next = new URLSearchParams(searchParams);
    setOrDelete(next, 'categoryId', categoryId);
    setOrDelete(next, 'minPriceMinor', minPriceMinor?.toString() || '');
    setOrDelete(next, 'maxPriceMinor', maxPriceMinor?.toString() || '');
    setOrDelete(next, 'minAvailable', minAvailable?.toString() || '');
    setOrDelete(next, 'sort', draftFilters.sort);
    next.set('page', '1');
    setSearchParams(next);
  };

  const changePage = (nextPage: number) => {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(nextPage));
    setSearchParams(next);
  };

  if (isLoading) return <StatusPanel kind="loading">Завантаження каталогу…</StatusPanel>;

  return (
    <section>
      <h2>Каталог товарів</h2>

      <form className="filter-form" onSubmit={applyFilters}>
        <label>
          Пошук за назвою або описом
          <input
            type="search"
            value={draftQuery}
            onChange={(event) => setDraftQuery(event.target.value)}
            maxLength={120}
          />
        </label>
        <label>
          Категорія
          <select
            value={categoryId}
            onChange={(event) => {
              const next = new URLSearchParams(searchParams);
              setOrDelete(next, 'categoryId', event.target.value);
              next.set('page', '1');
              setSearchParams(next);
            }}
          >
          <option value="">Усі категорії</option>
          {categories?.items.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label>
          Ціна від (грн)
          <input
            type="number"
            min="0"
            step="0.01"
            value={draftFilters.minPrice}
            onChange={(event) => setDraftFilters({ ...draftFilters, minPrice: event.target.value })}
          />
        </label>
        <label>
          Ціна до (грн)
          <input
            type="number"
            min="0"
            step="0.01"
            value={draftFilters.maxPrice}
            onChange={(event) => setDraftFilters({ ...draftFilters, maxPrice: event.target.value })}
          />
        </label>
        <label>
          Мінімальний залишок (N)
          <input
            type="number"
            min="1"
            step="1"
            value={draftFilters.minAvailable}
            onChange={(event) => setDraftFilters({ ...draftFilters, minAvailable: event.target.value })}
          />
        </label>
        <label>
          Сортування
          <select
            value={draftFilters.sort}
            onChange={(event) => setDraftFilters({ ...draftFilters, sort: event.target.value })}
          >
            <option value="priceAsc">Ціна: від дешевших</option>
            <option value="priceDesc">Ціна: від дорожчих</option>
            <option value="title">Назва</option>
          </select>
        </label>
        <button type="submit">Застосувати фільтри</button>
        {filterError && <p className="field-error" role="alert">{filterError}</p>}
      </form>

      {isCategoriesLoading && <StatusPanel kind="loading">Завантаження категорій…</StatusPanel>}
      {isCategoriesError && (
        <StatusPanel
          kind="error"
          action={<button type="button" onClick={() => refetchCategories()}>Спробувати ще раз</button>}
        >
          Не вдалося завантажити категорії.
        </StatusPanel>
      )}
      {isFetching && !isLoading && <StatusPanel kind="loading">Оновлення результатів…</StatusPanel>}
      {isError && (
        <StatusPanel kind="error" action={<button onClick={() => refetch()}>Спробувати ще раз</button>}>
          Помилка завантаження каталогу: {getErrorMessage(error)}
        </StatusPanel>
      )}
      {!isError && data?.items.length === 0 && (
        <StatusPanel kind="empty">За цими умовами товари не знайдені. Змініть фільтри й повторіть пошук.</StatusPanel>
      )}
      {!isError && data && data.items.length > 0 && (
        <>
          <div className="resource-grid">
            {data.items.map((item) => (
              <ResourceCard
                key={item.id}
                resource={item}
                selected={selectedIds.includes(item.id)}
                onToggleSelection={(id) => dispatch(toggleSelection(id))}
              />
            ))}
          </div>
          <nav className="pagination" aria-label="Сторінки каталогу">
            <button type="button" onClick={() => changePage(page - 1)} disabled={page <= 1}>Попередня</button>
            <span>Сторінка {page} з {Math.max(1, Math.ceil(data.total / pageSize))}</span>
            <button
              type="button"
              onClick={() => changePage(page + 1)}
              disabled={page >= Math.ceil(data.total / pageSize)}
            >
              Наступна
            </button>
          </nav>
        </>
      )}
    </section>
  );
}

function minorToMajor(value: string | null): string {
  if (!value || !/^\d+$/.test(value)) return '';
  return (Number(value) / 100).toFixed(2);
}

function majorToMinor(value: string): number | null {
  if (!value) return null;
  if (!/^(0|[1-9]\d*)(\.\d{1,2})?$/.test(value)) return null;
  const [units, fraction = ''] = value.split('.');
  const minor = Number(units) * 100 + Number(fraction.padEnd(2, '0'));
  return Number.isSafeInteger(minor) && minor <= 100_000_000 ? minor : null;
}

function parseOptionalInteger(value: string): number | null {
  if (!value) return null;
  if (!/^(0|[1-9]\d*)$/.test(value)) return null;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed <= 10_000 ? parsed : null;
}

function setOrDelete(params: URLSearchParams, key: string, value: string) {
  if (value) params.set(key, value);
  else params.delete(key);
}

function getErrorMessage(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'status' in error) {
    return `HTTP ${String(error.status)}`;
  }
  return 'перевірте з’єднання з API';
}
