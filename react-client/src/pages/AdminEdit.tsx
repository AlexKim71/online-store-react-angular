import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { selectIsEditor } from "../features/auth/demoRoleSlice";
import { ResourceForm } from "../features/admin/ResourceForm";
import { useGetResourceByIdQuery } from "../shared/api/apiSlice";
import { AccessDeniedPage } from "./AccessDeniedPage";
import { StatusPanel } from "../shared/ui/StatusPanel";

export function AdminEdit() {
  const isEditor = useSelector(selectIsEditor);
  const { id } = useParams<{ id: string }>();
  const { currentData: resource, isLoading, isError, refetch } =
    useGetResourceByIdQuery(id || '', { skip: !id });

  if (!isEditor) {
    return <AccessDeniedPage />;
  }
  if (isLoading) return <StatusPanel kind="loading">Завантаження товару…</StatusPanel>;
  if (isError) {
    return (
      <StatusPanel
        kind="error"
        action={<button type="button" onClick={() => refetch()}>Спробувати ще раз</button>}
      >
        Не вдалося завантажити товар.
      </StatusPanel>
    );
  }
  if (!resource) return <StatusPanel kind="empty">Товар не знайдено.</StatusPanel>;

  return (
    <section aria-labelledby="admin-edit-title" className="admin-edit">
      <h1 id="admin-edit-title">Редагування товару</h1>
      <ResourceForm
        key={resource.id}
        mode="edit"
        resourceId={resource.id}
        version={resource.version}
        initialValues={{
          title: resource.title,
          categoryId: resource.categoryId,
          price: (resource.priceMinor / 100).toFixed(2),
          stock: resource.available,
          sku: resource.details.sku,
          brand: resource.details.brand,
        }}
      />
    </section>
  );
}
