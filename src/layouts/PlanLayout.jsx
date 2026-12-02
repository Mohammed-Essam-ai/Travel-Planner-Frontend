import { useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import PlanSidebar from "../components/sidebar/PlanSidebar";
import { useAuth } from "../hooks/useAuth";
import sceneBg from "../assets/images/plan-bg.jpg";

// Full-bleed scenic layout for /plan: floating sidebar · heading on the photo · preferences card.
export default function PlanLayout() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const loc = useLocation();
  if (!user) return <Navigate to="/login" state={{ from: loc.pathname }} replace />;
  return (
    <div className="min-h-screen bg-[#5b9be6] bg-cover bg-center" style={{ backgroundImage: `url(${sceneBg})` }}>
      <header className="flex items-center justify-between px-4 py-3 xl:hidden">
        <button onClick={() => setOpen(true)} aria-label="Open menu" className="flex h-11 w-11 items-center justify-center rounded-full bg-[#3368bd] text-white shadow-md"><Menu /></button>
        <span className="rounded-full bg-[#3368bd] px-4 py-2 font-bold text-white shadow-md">TripMate</span>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white font-bold text-brand-indigo shadow-md">{(user.username?.[0] || "T").toUpperCase()}</span>
      </header>
      <div className="grid min-h-[calc(100vh-70px)] xl:min-h-screen xl:grid-cols-[244px_minmax(0,1fr)_626px] xl:gap-0 xl:p-[17px]">
        <PlanSidebar open={open} onClose={() => setOpen(false)} />
        <Outlet />
      </div>
    </div>
  );
}
