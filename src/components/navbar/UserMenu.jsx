import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown, LogOut } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { useUser } from "../../hooks/useUser";
import { USER_MENU_NAV } from "../../data/navigation";

// Avatar + dropdown (navigation shortcuts and log out). Used by the Navbar on every layout.
export default function UserMenu({ tone = "solid" }) {
  const { signOut } = useAuth();
  const { username, initial } = useUser();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const avatar = tone === "solid" ? "bg-white text-brand-indigo" : "bg-brand-indigo text-white";
  const chevron = tone === "solid" ? "text-white" : "text-brand-ink";
  return (
    <div ref={ref} className="relative flex justify-end">
      <button onClick={() => setOpen((o) => !o)} aria-haspopup="menu" aria-expanded={open} aria-label="Account menu" className="flex min-h-[44px] items-center gap-2">
        <span className={`flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold sm:h-12 sm:w-12 ${avatar}`}>{initial}</span>
        <ChevronDown size={16} className={chevron} />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-full z-50 mt-2 w-52 rounded-2xl bg-white p-2 shadow-card">
          <p className="px-3 py-2 text-sm font-semibold text-brand-ink">{username}</p>
          {USER_MENU_NAV.map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to} role="menuitem" onClick={() => setOpen(false)} className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-brand-deep hover:bg-brand-mist"><Icon size={18} />{label}</Link>
          ))}
          <button role="menuitem" onClick={() => { signOut(); navigate("/login"); }} className="flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3 text-red-600 hover:bg-red-50"><LogOut size={18} />Log out</button>
        </div>
      )}
    </div>
  );
}
