import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { selectIsEditor } from '../features/auth/demoRoleSlice';
import { useArchiveResourceMutation, useGetResourcesQuery } from '../shared/api/apiSlice';
import { getApiErrorInfo } from '../shared/api/errors';
import { AccessDeniedPage } from './AccessDeniedPage';
import { StatusPanel } from '../shared/ui/StatusPanel';

export function Admin() {
  const isEditor = useSelector(selectIsEditor);
  const { currentData, isLoading, isError, refetch } =
    useGetResourcesQuery('includeInactive=true&pageSize=100');
  const [archiveResource, { isLoading: isArchiving }] =
    useArchiveResourceMutation();
  const [actionError, setActionError] = useState<string | null>(null);

  if (!isEditor) return <AccessDeniedPage />;
  if (isLoading) return <StatusPanel kind="loading">Завантаження товарів…</StatusPanel>;
  if (isError) {
    return (
      <StatusPanel
        kind="error"
        action={<button type="button" onClick={() => refetch()}>Спробувати ще раз</button>}
      >
        Не вдалося завантажити товари.
      </StatusPanel>
    );
  }

  async function handleArchive(id: string) {
    if (!window.confirm('Заархівувати цей товар?')) return;
    setActionError(null);
    try {
      await archiveResource(id).unwrap();
    } catch (error) {
      setActionError(getApiErrorInfo(error).message);
    }
  }

  const resources = currentData?.items ?? [];

  return (
    <section className="admin-page">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Панель редактора</p>
          <h1>Керування товарами</h1>
        </div>
        <Link className="button-link button-link--primary" to="/admin/create">
          Створити товар
        </Link>
      </div>
      {actionError && <StatusPanel kind="error">{actionError}</StatusPanel>}
      {resources.length === 0 ? (
        <StatusPanel kind="empty">Товарів поки немає.</StatusPanel>
      ) : (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">Назва</th>
                <th scope="col">Артикул</th>
                <th scope="col">Ціна</th>
                <th scope="col">Залишок</th>
                <th scope="col">Стан</th>
                <th scope="col">Дії</th>
              </tr>
            </thead>
            <tbody>
              {resources.map((resource) => (
                <tr key={resource.id}>
                  <td>{resource.title}</td>
                  <td>{resource.details.sku}</td>
                  <td>{(resource.priceMinor / 100).toFixed(2)} грн</td>
                  <td>{resource.available}</td>
                  <td>{resource.isActive ? 'Активний' : 'Заархівований'}</td>
                  <td className="table-actions">
                    <Link to={`/admin/edit/${resource.id}`}>Редагувати</Link>
                    <Link to={`/catalog/${resource.id}`}>Переглянути</Link>
                    {resource.isActive && (
                      <button
                        type="button"
                        onClick={() => void handleArchive(resource.id)}
                        disabled={isArchiving}
                      >
                        {isArchiving ? 'Архівація…' : 'Архівувати'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
