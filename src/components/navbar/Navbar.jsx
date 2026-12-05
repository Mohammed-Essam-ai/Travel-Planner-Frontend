import { useNavigate } from "react-router-dom";
import { ArrowLeft, Menu } from "lucide-react";
import Logo from "../common/Logo";
import UserMenu from "./UserMenu";

const hideClass = { lg: "lg:hidden", xl: "xl:hidden" };

// The one top bar for every signed-in layout.
//  tone="solid"       blue bar (used where a sidebar exists; `hideFrom` hides it once the sidebar is visible)
//  tone="transparent" sits on the page gradient (sidebar-less screens)
//  onMenu → hamburger on the left;  back → "Back" button on the left.
export default function Navbar({ tone = "solid", hideFrom, onMenu, back = false }) {
  const navigate = useNavigate();
  const solid = tone === "solid";
  const base = solid ? "sticky top-0 z-30 bg-[#2f66c2] px-4 py-3" : "relative px-4 py-4 sm:px-8 lg:px-10";
  return (
    <header className={`grid grid-cols-[1fr_auto_1fr] items-center ${base} ${hideFrom ? hideClass[hideFrom] : ""}`}>
      <div>
        {onMenu && <button onClick={onMenu} aria-label="Open menu" className="flex h-11 w-11 items-center justify-center text-white"><Menu /></button>}
        {!onMenu && back && <button onClick={() => navigate(-1)} className="flex min-h-[44px] items-center gap-2 text-brand-ink hover:opacity-70"><ArrowLeft size={20} /><span className="hidden sm:inline">Back</span></button>}
      </div>
      <Logo light={solid} tagline={!solid} />
      <UserMenu tone={tone} />
    </header>
  );
}
