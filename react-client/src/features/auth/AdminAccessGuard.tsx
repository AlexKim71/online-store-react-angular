import type { ReactNode } from "react";
import { useSelector } from "react-redux";
import { AccessDeniedPage } from "../../pages/AccessDeniedPage.tsx";
import { selectIsEditor } from "./demoRoleSlice";

export interface AdminAccessGuardProps {
  children: ReactNode;
}

export function AdminAccessGuard({ children }: AdminAccessGuardProps) {
  const isEditor = useSelector(selectIsEditor);

  if (!isEditor) {
    return <AccessDeniedPage />;
  }

  return <>{children}</>;
}
