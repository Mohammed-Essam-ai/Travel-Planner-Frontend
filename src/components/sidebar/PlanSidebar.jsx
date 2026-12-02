import { NavLink, Link } from "react-router-dom";
import { Compass, CalendarDays, Heart, Settings, X } from "lucide-react";

const links = [
  { to: "/plan", label: "Plan a Trip", icon: Compass },
  { to: "/trips", label: "My Trips", icon: CalendarDays },
  { to: "/favorites", label: "Favorites", icon: Heart, fill: true },
  { to: "/profile", label: "Settings", icon: Settings },
];

// Floating sidebar from the Plan a Trip design (xl+). Below xl it becomes a slide-in drawer.
export default function PlanSidebar({ open, onClose }) {
  return (
    <>
      {open && <div className="fixed inset-0 z-40 bg-black/40 xl:hidden" onClick={onClose} />}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col rounded-r-[30px] bg-[#3368bd] px-2 pb-3 pt-5 shadow-2xl transition-transform xl:static xl:z-auto xl:w-auto xl:translate-x-0 xl:rounded-[30px] xl:shadow-none ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <button onClick={onClose} aria-label="Close menu" className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center text-white xl:hidden"><X /></button>
        <Link to="/" onClick={onClose} className="mt-6 flex flex-col items-center xl:mt-12">
          <span className="flex items-center gap-3">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="#8fc6ff" aria-hidden><path d="M2 12 22 2l-6 20-4-8-10-2Z" /></svg>
            <span className="text-[30px] font-bold text-white">TripMate</span>
          </span>
          <span className="mt-6 text-base text-white/90">Plan. Explore. Enjoy.</span>
        </Link>
        <nav className="mt-10 flex flex-col gap-2 xl:mt-[52px]">
          {links.map(({ to, label, icon: Icon, fill }) => (
            <NavLink key={to} to={to} onClick={onClose}
              className={({ isActive }) => `flex min-h-[68px] items-center gap-5 rounded-[22px] px-6 text-[22px] font-medium text-white transition ${isActive ? "bg-[#90c2ee]" : "hover:bg-white/10"}`}>
              {({ isActive }) => (<><Icon size={26} strokeWidth={1.7} className={fill ? "fill-[#b79cf0] text-[#b79cf0]" : isActive ? "text-white" : "text-[#b9d4f6]"} />{label}</>)}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto rounded-[20px] bg-[#233e6b] p-4 text-base leading-snug text-white">Your next adventure is just a click away! ✨</div>
      </aside>
    </>
  );
}
