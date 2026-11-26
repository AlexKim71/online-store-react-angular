import { Link } from 'react-router-dom';
import { useCancelRequestMutation, useGetRequestsQuery } from '../shared/api/apiSlice';
import { getApiErrorInfo } from '../shared/api/errors';
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle';
import { StatusPanel } from '../shared/ui/StatusPanel';

export function Requests() {
  useDocumentTitle('Заявки');
  const { data, isLoading, isError, refetch } = useGetRequestsQuery();
  const [cancelRequest, { isLoading: isCanceling, error: cancelError }] = useCancelRequestMutation();
  const cancelErrorInfo = getApiErrorInfo(cancelError);

  if (isLoading) return <StatusPanel kind="loading">Завантаження заявок…</StatusPanel>;
  if (isError) {
    return (
      <StatusPanel kind="error" action={<button onClick={() => refetch()}>Спробувати ще раз</button>}>
        Не вдалося завантажити заявки.
      </StatusPanel>
    );
  }

  const handleCancel = async (id: string) => {
    try {
      await cancelRequest(id).unwrap();
    } catch {
      // The error is shown below; request data stays in RTK Query's cache.
    }
  };

  return (
    <section>
      <h2>Заявки</h2>
      {cancelError && <StatusPanel kind="error">{cancelErrorInfo.message}</StatusPanel>}
      {!data?.items.length && <StatusPanel kind="empty">Заявок поки немає.</StatusPanel>}
      {!!data?.items.length && (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Дата (UTC)</th>
                <th>Статус</th>
                <th>Сума</th>
                <th>Дії</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((request) => (
                <tr key={request.id}>
                  <td>{request.id}</td>
                  <td>{new Date(request.createdAt).toLocaleString('uk-UA', { timeZone: 'UTC', timeZoneName: 'short' })}</td>
                  <td>
                    <span className={`status-text status-text--${request.status.toLowerCase()}`}>
                      {request.status === 'Active' ? 'Активна' : 'Скасована'}
                    </span>
                  </td>
                  <td>{(request.totalMinor / 100).toFixed(2)} грн</td>
                  <td>
                    <Link to={`/requests/${request.id}`}>Деталі</Link>
                    {request.status === 'Active' && (
                      <button
                        type="button"
                        onClick={() => void handleCancel(request.id)}
                        disabled={isCanceling}
                      >
                        {isCanceling ? 'Скасування…' : 'Скасувати'}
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
