import { PropsWithChildren } from "react";
import { Navigate } from "react-router-dom";

export function ProtectedRoute({ children }: PropsWithChildren) {
  const token = localStorage.getItem("portfolio-admin-token");

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}
