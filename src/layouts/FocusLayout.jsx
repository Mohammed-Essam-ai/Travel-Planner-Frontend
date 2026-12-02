import { Navigate, Outlet, useLocation } from "react-router-dom";
import TopNav from "../components/navbar/TopNav";
import { useAuth } from "../hooks/useAuth";

// Sidebar-less layout used by the "Top destinations" and trip-plan (pg 2) screens.
export default function FocusLayout() {
  const { user } = useAuth();
  const loc = useLocation();
  if (!user) return <Navigate to="/login" state={{ from: loc.pathname }} replace />;
  return (
    <div className="focus-bg min-h-screen">
      <TopNav />
      <main className="px-4 pb-10 sm:px-8 lg:px-[25px]"><Outlet /></main>
    </div>
  );
}
