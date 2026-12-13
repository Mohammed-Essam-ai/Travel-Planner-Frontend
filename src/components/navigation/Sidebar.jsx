import { NavLink } from "react-router-dom";
import Icon from "../icons/Icon";
import Logo from "../common/Logo";
import { NAV_ITEMS } from "../../constants/navigation";

// Dark-blue sidebar. Fixed column on lg+, slide-in drawer below (opened from MobileTopBar).
export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <div className="fixed inset-0 z-40 bg-midnight/50 lg:hidden" onClick={onClose} aria-hidden="true" />}
      <aside aria-label="Sidebar" className={`bg-sidebar fixed inset-y-0 left-0 z-50 flex w-[268px] flex-col px-4 pb-4 pt-6 shadow-pop transition-transform lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:w-[232px] lg:shrink-0 lg:translate-x-0 lg:shadow-none ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-7 flex items-start justify-between px-2">
          <Logo light tagline />
          <button onClick={onClose} aria-label="Close menu" className="flex h-9 w-9 items-center justify-center rounded-full text-white/80 hover:bg-white/10 lg:hidden"><Icon name="x" /></button>
        </div>
        <nav aria-label="Main navigation" className="thin-scroll flex flex-col gap-1.5 overflow-y-auto">
          {NAV_ITEMS.map(({ to, label, icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={onClose}
              className={({ isActive }) => `flex min-h-[44px] items-center gap-3 rounded-2xl px-4 text-[15px] transition ${isActive ? "bg-white font-bold text-indigo shadow-soft" : "font-medium text-white/80 hover:bg-white/10 hover:text-white"}`}>
              <Icon name={icon} className="h-5 w-5" />{label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto rounded-2xl bg-white/15 p-4 text-sm leading-snug text-white/90">Your next adventure is just a click away!</div>
      </aside>
    </>
  );
}
