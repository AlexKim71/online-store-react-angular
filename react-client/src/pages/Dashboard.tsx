import { useDocumentTitle } from '../shared/hooks/useDocumentTitle';
import { useGetResourcesQuery, useGetSummaryQuery } from '../shared/api/apiSlice';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { selectSelectedResourceIds, toggleSelection } from '../features/catalog/selectionSlice';
import { ResourceCard } from '../shared/ui/ResourceCard';
import { StatusPanel } from '../shared/ui/StatusPanel';

export function Dashboard() {
  useDocumentTitle('Дашборд - Онлайн магазин');
  const { data, isLoading, isError, refetch } = useGetSummaryQuery();
  const {
    currentData: resources,
    isError: isResourcesError,
    refetch: refetchResources,
  } = useGetResourcesQuery('includeInactive=true&pageSize=100');
  const selectedIds = useAppSelector(selectSelectedResourceIds);
  const dispatch = useAppDispatch();

  if (isLoading) return <StatusPanel kind="loading">Завантаження підсумків…</StatusPanel>;
  if (isError) {
    return (
      <StatusPanel kind="error" action={<button onClick={() => refetch()}>Спробувати ще раз</button>}>
        Не вдалося завантажити підсумки.
      </StatusPanel>
    );
  }
  const selectedResources = resources?.items.filter((resource) => selectedIds.includes(resource.id)) ?? [];

  return (
    <section>
      <h2>Дашборд</h2>
      <div className="summary-grid">
        <article className="summary-card">
          <h3>Всього товарів</h3>
          <p className="summary-value">{data?.resourceCount ?? 0}</p>
        </article>
        <article className="summary-card">
          <h3>Активні заявки</h3>
          <p className="summary-value">{data?.activeRequestCount ?? 0}</p>
        </article>
        <article className="summary-card">
          <h3>Доступно одиниць</h3>
          <p className="summary-value">{data?.availableUnits ?? 0}</p>
        </article>
      </div>
      <h3>Обрані товари ({selectedIds.length})</h3>
      {selectedIds.length === 0 && <p>Додайте товари до обраного з каталогу.</p>}
      {isResourcesError && (
        <StatusPanel
          kind="error"
          action={<button type="button" onClick={() => refetchResources()}>Спробувати ще раз</button>}
        >
          Не вдалося оновити список обраних товарів.
        </StatusPanel>
      )}
      <div className="resource-grid">
        {selectedResources.map((resource) => (
          <ResourceCard
            key={resource.id}
            resource={resource}
            selected
            onToggleSelection={(id) => dispatch(toggleSelection(id))}
          />
        ))}
      </div>
    </section>
  );
}
