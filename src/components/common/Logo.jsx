import { Link } from "react-router-dom";

export const PlaneMark = ({ className = "h-8 w-8", color = "#6db8ff" }) => (
  <svg className={className} viewBox="0 0 24 24" fill={color} aria-hidden><path d="M2 12 22 2l-6 20-4-8-10-2Z" /></svg>
);

// Brand lockup. `light` = white text (on blue), otherwise dark; `tagline` adds "Plan. Explore. Enjoy.".
export default function Logo({ light = false, tagline = false, to = "/", className = "" }) {
  return (
    <Link to={to} className={`flex items-center gap-2 sm:gap-3 ${className}`} aria-label="TripMate home">
      <PlaneMark className={tagline ? "h-9 w-9 sm:h-14 sm:w-14" : "h-8 w-8"} />
      <span className="leading-tight">
        <span className={`block text-xl font-bold sm:text-2xl ${light ? "text-white" : "text-brand-ink"}`}>TripMate</span>
        {tagline && <span className="hidden text-[10px] text-slate-500 sm:block">Plan. Explore. Enjoy.</span>}
      </span>
    </Link>
  );
}
