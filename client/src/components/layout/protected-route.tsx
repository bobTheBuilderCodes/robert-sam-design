import { PropsWithChildren } from "react";
import { Navigate } from "react-router-dom";
import { isAdminAuthenticated } from "../../lib/admin-store";

export function ProtectedRoute({ children }: PropsWithChildren) {
  if (!isAdminAuthenticated()) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}
