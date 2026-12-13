import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/navigation/Sidebar";
import MobileTopBar from "../components/navigation/MobileTopBar";

// Signed-in shell: sidebar (drawer on mobile) + scrollable content on the app background.
// Pages choose their own inner layout (PageShell for standard pages, full-bleed for /plan).
export default function AppLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <MobileTopBar onMenu={() => setOpen(true)} />
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <main className="bg-app min-w-0 flex-1"><Outlet /></main>
    </div>
  );
}
