import { Link } from "react-router-dom";
import { FOOTER_NAV } from "../../data/navigation";

export default function Footer() {
  return (
    <footer className="px-4 py-6 text-center text-sm text-[#0f2a52] sm:px-8 lg:px-10">
      <nav aria-label="Footer" className="mb-2 flex flex-wrap justify-center gap-x-6 gap-y-1">
        {FOOTER_NAV.map(({ to, label }) => <Link key={to} to={to} className="font-medium hover:underline">{label}</Link>)}
      </nav>
      <p>© {new Date().getFullYear()} TripMate · Plan. Explore. Enjoy.</p>
    </footer>
  );
}
