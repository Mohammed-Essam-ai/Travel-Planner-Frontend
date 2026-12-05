import { NavLink, Link, useNavigate } from "react-router-dom";
import { LogOut, X } from "lucide-react";
import Logo, { PlaneMark } from "../common/Logo";
import { useAuth } from "../../hooks/useAuth";
import { PANEL_NAV, FLOATING_NAV } from "../../data/navigation";

// One sidebar, two looks. Below its breakpoint it becomes a slide-in drawer (opened by the Navbar).
//  variant="panel"    full-height panel used by MainLayout (lg+)
//  variant="floating" rounded floating card used by the scenic /plan layout (xl+)
const styles = {
  panel: {
    overlay: "lg:hidden",
    aside: "w-64 bg-gradient-to-b from-[#3a72d0] to-[#2a5db5] p-4 lg:static lg:z-auto lg:translate-x-0",
    close: "lg:hidden",
    item: (active) => `min-h-[52px] gap-3 rounded-2xl px-4 text-base font-medium ${active ? "bg-white text-brand-indigo shadow-soft" : "text-white/85 hover:bg-white/15"}`,
    note: "rounded-2xl bg-white/20 p-4 text-sm",
  },
  floating: {
    overlay: "xl:hidden",
    aside: "w-72 rounded-r-[30px] bg-[#3368bd] px-2 pb-3 pt-5 shadow-2xl xl:static xl:z-auto xl:w-auto xl:translate-x-0 xl:rounded-[30px] xl:shadow-none",
    close: "xl:hidden",
    item: (active) => `min-h-[68px] gap-5 rounded-[22px] px-6 text-[22px] font-medium text-white ${active ? "bg-[#90c2ee]" : "hover:bg-white/10"}`,
    note: "rounded-[20px] bg-[#233e6b] p-4 text-base leading-snug",
  },
};

export default function Sidebar({ variant = "panel", open, onClose }) {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const floating = variant === "floating";
  const st = styles[variant];
  const items = floating ? FLOATING_NAV : PANEL_NAV;

  return (
    <>
      {open && <div className={`fixed inset-0 z-40 bg-black/40 ${st.overlay}`} onClick={onClose} />}
      <aside className={`fixed inset-y-0 left-0 z-50 flex flex-col transition-transform ${st.aside} ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <button onClick={onClose} aria-label="Close menu" className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center text-white ${st.close}`}><X /></button>

        {floating ? (
          <Link to="/" onClick={onClose} className="mt-6 flex flex-col items-center xl:mt-12" aria-label="TripMate home">
            <span className="flex items-center gap-3"><PlaneMark className="h-[30px] w-[30px]" color="#8fc6ff" /><span className="text-[30px] font-bold text-white">TripMate</span></span>
            <span className="mt-6 text-base text-white/90">Plan. Explore. Enjoy.</span>
          </Link>
        ) : (
          <div className="mb-6 px-2 pt-3"><Logo light /></div>
        )}

        <nav className={`flex flex-col gap-2 ${floating ? "mt-10 xl:mt-[52px]" : ""}`}>
          {items.map(({ to, label, icon, floatingIcon, floatingFill, end }) => {
            const Icon = floating ? floatingIcon ?? icon : icon; // items without a floating icon reuse the regular one
            return (
              <NavLink key={to} to={to} end={end} onClick={onClose} className={({ isActive }) => `flex items-center transition ${st.item(isActive)}`}>
                {({ isActive }) => (
                  <>
                    <Icon size={floating ? 26 : 22} strokeWidth={floating ? 1.7 : 2} className={floating ? (floatingFill ? "fill-[#b79cf0] text-[#b79cf0]" : isActive ? "text-white" : "text-[#b9d4f6]") : ""} />
                    {label}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-auto space-y-3">
          {!floating && (
            <button onClick={() => { signOut(); navigate("/login"); }} className="flex min-h-[44px] w-full items-center gap-3 rounded-2xl px-4 text-white/85 hover:bg-white/15"><LogOut size={20} /> Log out</button>
          )}
          <div className={`text-white ${st.note}`}>Your next adventure is just a click away! ✨</div>
        </div>
      </aside>
    </>
  );
}
