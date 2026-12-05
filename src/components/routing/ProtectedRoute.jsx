import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

// Layout route: renders child routes only for signed-in users, otherwise sends them to /login
// (remembering where they were going).
export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  const loc = useLocation();
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: loc.pathname }} replace />;
  return <Outlet />;
}
