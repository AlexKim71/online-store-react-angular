import { Link, useParams } from 'react-router-dom';
import { useGetRequestByIdQuery, useGetResourceByIdQuery } from '../shared/api/apiSlice';
import { StatusPanel } from '../shared/ui/StatusPanel';

export function RequestDetail() {
  const { id } = useParams<{ id: string }>();
  const {
    currentData: request,
    isLoading,
    isError,
    refetch,
  } = useGetRequestByIdQuery(id || '', { skip: !id });
  const {
    currentData: resource,
    isError: resourceError,
    refetch: refetchResource,
  } = useGetResourceByIdQuery(
    request?.resourceId || '',
    { skip: !request },
  );

  if (isLoading) return <StatusPanel kind="loading">Завантаження заявки…</StatusPanel>;
  if (isError) {
    return (
      <StatusPanel kind="error" action={<button onClick={() => refetch()}>Спробувати ще раз</button>}>
        Не вдалося завантажити заявку.
      </StatusPanel>
    );
  }
  if (!request) return <StatusPanel kind="empty">Заявку не знайдено.</StatusPanel>;

  return (
    <article>
      <h2>Деталі заявки {request.id}</h2>
      <p><strong>Статус:</strong> {request.status === 'Active' ? 'Активна' : 'Скасована'}</p>
      <p>
        <strong>Товар:</strong>{' '}
        {resource ? <Link to={`/catalog/${resource.id}`}>{resource.title}</Link> : request.resourceId}
        {resourceError && (
          <span>
            {' '}(не вдалося завантажити опис товару){' '}
            <button type="button" onClick={() => refetchResource()}>Повторити</button>
          </span>
        )}
      </p>
      <p><strong>Кількість:</strong> {request.quantity} шт.</p>
      <p><strong>Ціна на момент створення:</strong> {(request.unitPriceMinor / 100).toFixed(2)} грн</p>
      <p><strong>Сума:</strong> {(request.totalMinor / 100).toFixed(2)} грн</p>
      <p>
        <strong>Створено:</strong>{' '}
        {new Date(request.createdAt).toLocaleString('uk-UA', { timeZone: 'UTC', timeZoneName: 'short' })}
      </p>
      <p><strong>Код клієнта:</strong> {request.customerCode}</p>
      <Link to="/requests">Повернутися до заявок</Link>
    </article>
  );
}
