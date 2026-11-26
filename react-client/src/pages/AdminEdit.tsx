import { useParams } from 'react-router-dom';
import { ResourceForm } from '../features/admin/ResourceForm';
import { useGetResourceByIdQuery } from '../shared/api/apiSlice';
import { StatusPanel } from '../shared/ui/StatusPanel';

export function AdminEdit() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError, refetch } = useGetResourceByIdQuery(id || '', { skip: !id });

  if (isLoading) return <StatusPanel kind="loading">Завантаження товару…</StatusPanel>;
  if (isError) return <StatusPanel kind="error" action={<button onClick={() => refetch()}>Спробувати ще раз</button>}>Не вдалося завантажити товар.</StatusPanel>;
  if (!data) return <StatusPanel kind="empty">Товар не знайдено.</StatusPanel>;

  return (
    <ResourceForm
      initialData={data}
      onReloadLatest={async () => await refetch().unwrap()}
    />
  );
}
