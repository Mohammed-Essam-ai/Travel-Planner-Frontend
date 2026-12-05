import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

// Layout route for Login/Register: signed-in users are sent on to the page they originally
// asked for (set by <ProtectedRoute>), or home.
export default function GuestRoute() {
  const { isAuthenticated } = useAuth();
  const loc = useLocation();
  return isAuthenticated ? <Navigate to={loc.state?.from || "/"} replace /> : <Outlet />;
}
