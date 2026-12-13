import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Spinner } from "../components/common/Feedback";

// Layout route for Login/Register: signed-in users go to the page they originally asked for, or Home.
export default function GuestRoute() {
  const { isAuthenticated, initializing } = useAuth();
  const loc = useLocation();
  if (initializing) return <div className="grid min-h-screen place-items-center bg-app"><Spinner label="Restoring your session…" /></div>;
  return isAuthenticated ? <Navigate to={loc.state?.from || "/"} replace /> : <Outlet />;
}
