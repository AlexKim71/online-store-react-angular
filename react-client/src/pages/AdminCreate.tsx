import { useSelector } from "react-redux";
import { selectIsEditor } from "../features/auth/demoRoleSlice";
import { ResourceForm } from "../features/admin/ResourceForm";
import { AccessDeniedPage } from "./AccessDeniedPage";

export function AdminCreate() {
  const isEditor = useSelector(selectIsEditor);

  if (!isEditor) {
    return <AccessDeniedPage />;
  }

  return (
    <section aria-labelledby="admin-create-title" className="admin-create">
      <h1 id="admin-create-title">Создание ресурса</h1>
      <ResourceForm mode="create" />
    </section>
  );
}
