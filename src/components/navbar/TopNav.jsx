import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ChevronDown, Home, Briefcase, Heart, Settings, LogOut } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

// Top navigation from the "Top destinations" frame: Back · logo · profile menu.
export default function TopNav({ back = true }) {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  const items = [["/", "Home", Home], ["/trips", "My Trips", Briefcase], ["/favorites", "Favorites", Heart], ["/profile", "Settings", Settings]];

  return (
    <header className="relative grid grid-cols-[1fr_auto_1fr] items-center px-4 py-4 sm:px-8 lg:px-10">
      <div>{back && <button onClick={() => navigate(-1)} className="flex min-h-[44px] items-center gap-2 text-[#15172c] hover:opacity-70"><ArrowLeft size={20} /> <span className="hidden sm:inline">Back</span></button>}</div>
      <Link to="/" className="flex items-center gap-2 sm:gap-3">
        <svg className="h-9 w-9 sm:h-14 sm:w-14" viewBox="0 0 24 24" fill="#6db8ff"><path d="M2 12 22 2l-6 20-4-8-10-2Z" /></svg>
        <span className="leading-tight"><span className="block text-xl font-bold text-brand-ink sm:text-2xl">TripMate</span><span className="hidden text-[10px] text-slate-500 sm:block">Plan. Explore. Enjoy.</span></span>
      </Link>
      <div ref={ref} className="relative flex justify-end">
        <button onClick={() => setOpen((o) => !o)} aria-haspopup="menu" aria-expanded={open} className="flex min-h-[44px] items-center gap-2">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-indigo text-lg font-bold text-white sm:h-12 sm:w-12">{(user?.username?.[0] || "T").toUpperCase()}</span>
          <ChevronDown size={16} className="text-brand-ink" />
        </button>
        {open && (
          <div role="menu" className="absolute right-0 top-full z-40 mt-2 w-52 rounded-2xl bg-white p-2 shadow-card">
            <p className="px-3 py-2 text-sm font-semibold text-brand-ink">{user?.username}</p>
            {items.map(([to, label, Icon]) => <Link key={to} to={to} role="menuitem" onClick={() => setOpen(false)} className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-brand-deep hover:bg-brand-mist"><Icon size={18} />{label}</Link>)}
            <button role="menuitem" onClick={() => { signOut(); navigate("/login"); }} className="flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3 text-red-600 hover:bg-red-50"><LogOut size={18} />Log out</button>
          </div>
        )}
      </div>
    </header>
  );
}
