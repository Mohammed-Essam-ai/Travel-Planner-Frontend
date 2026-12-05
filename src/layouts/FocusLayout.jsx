import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/Footer";

// Sidebar-less shell for "Top destinations" and "Your Trip": transparent Navbar (with Back), body, footer.
export default function FocusLayout() {
  return (
    <div className="app-bg flex min-h-screen flex-col">
      <Navbar tone="transparent" back />
      <main className="flex-1 px-4 pb-10 sm:px-8 lg:px-10"><Outlet /></main>
      <Footer />
    </div>
  );
}
