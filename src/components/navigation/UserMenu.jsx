import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "../icons/Icon";
import Avatar from "../common/Avatar";
import { useAuth } from "../../hooks/useAuth";

// Avatar + chevron with a dropdown (Settings, Favorites, Log out).
export default function UserMenu({ dark = false }) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc); };
  }, []);
  const item = "flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-sm font-medium text-body hover:bg-mist";
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-haspopup="menu" aria-expanded={open} aria-label="Account menu" className="flex min-h-[44px] items-center gap-1.5">
        <Avatar name={user?.username} className={dark ? "!bg-white !text-indigo" : "!bg-indigo"} size="h-11 w-11 text-lg" />
        <Icon name="chevron-down" className={`h-4 w-4 ${dark ? "text-white" : "text-muted"}`} />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-full z-50 mt-2 w-56 rounded-2xl border border-line bg-white p-2 shadow-pop">
          <div className="px-3 py-2"><p className="text-sm font-bold text-ink">{user?.username}</p><p className="truncate text-xs text-muted">{user?.email}</p></div>
          <Link to="/settings" role="menuitem" onClick={() => setOpen(false)} className={item}><Icon name="sliders" className="h-4 w-4" />Settings</Link>
          <Link to="/favorites" role="menuitem" onClick={() => setOpen(false)} className={item}><Icon name="heart" className="h-4 w-4" />Favorites</Link>
          <button role="menuitem" onClick={() => { signOut(); navigate("/login"); }} className={`${item} w-full text-red-600 hover:!bg-red-50`}><Icon name="logout" className="h-4 w-4" />Log out</button>
        </div>
      )}
    </div>
  );
}
