import Icon from "../icons/Icon";
import Logo from "../common/Logo";
import UserMenu from "./UserMenu";

// Top bar shown below lg (where the sidebar becomes a drawer).
export default function MobileTopBar({ onMenu }) {
  return (
    <header className="bg-sidebar sticky top-0 z-30 grid grid-cols-[44px_1fr_auto] items-center gap-2 px-3 py-2 lg:hidden">
      <button onClick={onMenu} aria-label="Open menu" className="flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10"><Icon name="menu" /></button>
      <div className="flex justify-center"><Logo light /></div>
      <UserMenu dark />
    </header>
  );
}
