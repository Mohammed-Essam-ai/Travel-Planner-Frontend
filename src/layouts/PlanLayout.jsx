import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";
import Sidebar from "../components/sidebar/Sidebar";
import sceneBg from "../assets/images/plan-bg.jpg";

// Full-bleed scenic shell for /plan: floating sidebar · heading on the photo · preferences card.
// (No footer: the photo is meant to fill the viewport.)
export default function PlanLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#5b9be6] bg-cover bg-center" style={{ backgroundImage: `url(${sceneBg})` }}>
      <Navbar tone="solid" hideFrom="xl" onMenu={() => setOpen(true)} />
      <div className="grid min-h-[calc(100vh-70px)] xl:min-h-screen xl:grid-cols-[244px_minmax(0,1fr)_626px] xl:gap-0 xl:p-[17px]">
        <Sidebar variant="floating" open={open} onClose={() => setOpen(false)} />
        <Outlet />
      </div>
    </div>
  );
}
