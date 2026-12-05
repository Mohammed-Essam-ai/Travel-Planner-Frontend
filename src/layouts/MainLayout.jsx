import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";
import Sidebar from "../components/sidebar/Sidebar";
import Footer from "../components/footer/Footer";

// Standard app shell: full-height sidebar (lg+) / drawer + Navbar (below lg), page body, footer.
export default function MainLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <Navbar tone="solid" hideFrom="lg" onMenu={() => setOpen(true)} />
      <Sidebar variant="panel" open={open} onClose={() => setOpen(false)} />
      <div className="app-bg flex min-w-0 flex-1 flex-col">
        <main className="flex-1 px-4 py-6 sm:px-8 lg:px-10 lg:py-9"><Outlet /></main>
        <Footer />
      </div>
    </div>
  );
}
