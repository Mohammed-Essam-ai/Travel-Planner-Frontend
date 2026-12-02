import { Check } from "lucide-react";
import { Link } from "react-router-dom";

// "Destinations ✓ — Plan ✓ — 3 Your Trip" progress header from pg 2.
export default function Stepper({ destinationsTo = "/recommendations", planTo = "/plan" }) {
  const Circle = ({ children }) => <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#3271d7] text-xl font-bold text-white sm:h-12 sm:w-12 lg:h-[60px] lg:w-[60px] lg:text-[32px]">{children}</span>;
  const Line = () => <span className="hidden h-px w-6 bg-[#224a8a]/70 sm:block lg:w-[42px]" />;
  const label = "t-28 font-medium text-[#224a8a]";
  return (
    <ol className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:gap-x-4" aria-label="Progress">
      <li><Link to={destinationsTo} className="flex items-center gap-2 sm:gap-3 hover:opacity-80"><Circle><Check strokeWidth={3} className="h-5 w-5 sm:h-7 sm:w-7 lg:h-9 lg:w-9" /></Circle><span className={label}>Destinations</span></Link></li>
      <Line />
      <li><Link to={planTo} className="flex items-center gap-2 sm:gap-3 hover:opacity-80"><Circle><Check strokeWidth={3} className="h-5 w-5 sm:h-7 sm:w-7 lg:h-9 lg:w-9" /></Circle><span className={label}>Plan</span></Link></li>
      <Line />
      <li aria-current="step" className="flex items-center gap-2 sm:gap-3"><Circle>3</Circle><span className={label}>Your Trip</span></li>
    </ol>
  );
}
