import { Link, useParams } from 'react-router-dom';
import { useGetResourceByIdQuery } from '../shared/api/apiSlice';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { toggleSelection } from '../features/catalog/selectionSlice';
import { StatusPanel } from '../shared/ui/StatusPanel';
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle';

export function ResourceDetail() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const selectedIds = useAppSelector((state) => state.selection.ids);
  const { currentData: data, isLoading, isError, refetch } =
    useGetResourceByIdQuery(id || '', { skip: !id });
  useDocumentTitle(data?.title || 'Деталі товару');

  if (isLoading) return <StatusPanel kind="loading">Завантаження товару…</StatusPanel>;
  if (isError) {
    return (
      <StatusPanel kind="error" action={<button onClick={() => refetch()}>Спробувати ще раз</button>}>
        Не вдалося завантажити товар.
      </StatusPanel>
    );
  }
  if (!data) return <StatusPanel kind="empty">Товар не знайдено.</StatusPanel>;

  return (
    <article>
      <h2>{data.title}</h2>
      <p>{data.description || 'Опис відсутній.'}</p>
      <p><strong>Артикул:</strong> {data.details.sku}</p>
      <p><strong>Бренд:</strong> {data.details.brand}</p>
      <p><strong>Категорія ID:</strong> {data.categoryId}</p>
      <p><strong>Ціна:</strong> {(data.priceMinor / 100).toFixed(2)} грн</p>
      <p><strong>Доступний залишок:</strong> {data.available} шт.</p>
      <p><strong>Статус:</strong> {data.isActive ? 'Активний' : 'Архівований'}</p>
      <p><strong>Теги:</strong> {data.tags.length ? data.tags.join(', ') : 'Немає'}</p>
      <p><strong>Версія:</strong> {data.version}</p>
      <div className="button-row">
        <button
          type="button"
          aria-pressed={selectedIds.includes(data.id)}
          onClick={() => dispatch(toggleSelection(data.id))}
        >
          {selectedIds.includes(data.id) ? 'Видалити з обраного' : 'Додати в обране'}
        </button>
        {data.isActive && data.available > 0 && (
          <Link className="button-link" to={`/request/new/${data.id}`}>Оформити заявку</Link>
        )}
        <Link to="/catalog">Повернутися до каталогу</Link>
      </div>
    </article>
  );
}
