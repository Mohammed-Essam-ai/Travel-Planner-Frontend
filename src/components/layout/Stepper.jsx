import { Link } from "react-router-dom";
import Icon from "../icons/Icon";

// "Destinations ✓ — Plan ✓ — 3 Your Trip" (trip details header).
export default function Stepper({ destinationsTo = "/recommendations", planTo = "/plan" }) {
  const Done = ({ to, label }) => (
    <Link to={to} className="flex items-center gap-2 text-[#2a3fa8] hover:opacity-80">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-nile text-white"><Icon name="check" className="h-4 w-4" strokeWidth={3} /></span>
      <span className="text-sm font-semibold">{label}</span>
    </Link>
  );
  const Line = () => <span className="hidden h-px w-10 bg-[#aab6e6] sm:block" />;
  return (
    <nav aria-label="Progress" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
      <Done to={destinationsTo} label="Destinations" /><Line /><Done to={planTo} label="Plan" /><Line />
      <span aria-current="step" className="flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo text-sm font-bold text-white">3</span><span className="text-sm font-bold text-ink">Your Trip</span></span>
    </nav>
  );
}
