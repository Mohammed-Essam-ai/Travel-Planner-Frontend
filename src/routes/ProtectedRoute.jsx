import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Spinner, ErrorState } from "../components/common/Feedback";

// Layout route: child routes render only for signed-in users, otherwise → /login (remembering the target).
export default function ProtectedRoute() {
  const { isAuthenticated, initializing, bootError, retryBootstrap } = useAuth();
  const loc = useLocation();
  if (initializing) return <div className="grid min-h-screen place-items-center bg-app"><Spinner label="Restoring your session…" /></div>;
  if (bootError) return <div className="grid min-h-screen place-items-center bg-app p-4"><ErrorState message={bootError} onRetry={retryBootstrap} /></div>;
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: loc.pathname + loc.search }} replace />;
  return <Outlet />;
}
