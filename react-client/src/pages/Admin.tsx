import { Link } from 'react-router-dom';
import { useArchiveResourceMutation, useGetResourcesQuery } from '../shared/api/apiSlice';
import { getApiErrorInfo } from '../shared/api/errors';
import { StatusPanel } from '../shared/ui/StatusPanel';

export function Admin() {
  const { data, isLoading, isError, refetch } = useGetResourcesQuery('includeInactive=true&pageSize=100');
  const [archiveResource, { isLoading: isArchiving, error: archiveError }] = useArchiveResourceMutation();
  const archiveErrorInfo = getApiErrorInfo(archiveError);

  if (isLoading) return <StatusPanel kind="loading">Завантаження товарів…</StatusPanel>;
  if (isError) {
    return (
      <StatusPanel kind="error" action={<button onClick={() => refetch()}>Спробувати ще раз</button>}>
        Не вдалося завантажити товари.
      </StatusPanel>
    );
  }

  const handleArchive = async (id: string) => {
    if (!window.confirm('Архівувати цей товар?')) return;
    try {
      await archiveResource(id).unwrap();
    } catch {
      // The mutation error is rendered below; keep the list and form state intact.
    }
  };

  return (
    <section>
      <div className="section-heading">
        <h2>Управління товарами</h2>
        <Link className="button-link" to="/admin/create">+ Створити товар</Link>
      </div>
      {archiveError && (
        <StatusPanel kind="error">
          Не вдалося архівувати товар: {archiveErrorInfo.message}
        </StatusPanel>
      )}
      {!data?.items.length && <StatusPanel kind="empty">Товарів поки немає.</StatusPanel>}
      <div className="table-scroll">
      <table>
        <thead>
          <tr style={{ borderBottom: '2px solid gray', textAlign: 'left' }}>
            <th>Назва</th>
            <th>SKU</th>
            <th>Ціна</th>
            <th>Залишок</th>
            <th>Статус</th>
            <th>Дії</th>
          </tr>
        </thead>
        <tbody>
          {data?.items.map(r => (
            <tr key={r.id} style={{ borderBottom: '1px solid lightgray' }}>
              <td>{r.title}</td>
              <td>{r.details.sku}</td>
              <td>{(r.priceMinor / 100).toFixed(2)} грн</td>
              <td>{r.available}</td>
              <td>{r.isActive ? 'Активний' : 'Архівований'}</td>
              <td>
                <Link to={`/admin/edit/${r.id}`}>Редагувати</Link>
                {' · '}
                <Link to={`/catalog/${r.id}`}>Деталі</Link>
                {r.isActive && (
                  <>
                    {' · '}
                    <button type="button" onClick={() => void handleArchive(r.id)} disabled={isArchiving}>
                      {isArchiving ? 'Архівація…' : 'Архівувати'}
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </section>
  );
}
