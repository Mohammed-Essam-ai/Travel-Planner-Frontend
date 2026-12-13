import { Outlet } from "react-router-dom";
import Logo from "../components/common/Logo";
import Icon from "../components/icons/Icon";
import { DesertScene } from "../components/art/Scenes";

// Login / Register shell: diagonal blue gradient, brand story on the left (lg+), form card on the right.
export default function AuthLayout() {
  return (
    <div className="bg-auth min-h-screen">
      <div className="mx-auto grid min-h-screen max-w-[1240px] items-center gap-10 px-4 py-8 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:px-12">
        <section className="hidden lg:block">
          <Logo />
          <h1 className="mt-14 max-w-md font-display text-[56px] font-extrabold leading-[1.05]">Where do you want to go?</h1>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-[#2c3a6e]">Log in to pick up your trip plans and favorite destinations, or create an account in under a minute.</p>
          <div className="relative mt-10 h-[330px] w-[290px]">
            <div className="h-full w-full overflow-hidden rounded-t-[145px] rounded-b-[28px] shadow-pop"><DesertScene /></div>
            <div className="absolute -right-24 top-10 flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-pop">
              <Icon name="pin" className="h-5 w-5 text-indigo" />
              <div><p className="text-sm font-bold text-ink">Giza, Egypt</p><p className="text-xs text-muted">Pyramids &amp; the Sphinx</p></div>
            </div>
          </div>
        </section>
        <section className="mx-auto w-full max-w-[480px]">
          <div className="mb-6 flex justify-center lg:hidden"><Logo /></div>
          <div className="rounded-[32px] border border-white/70 bg-white p-6 shadow-pop sm:p-9"><Outlet /></div>
        </section>
      </div>
    </div>
  );
}
