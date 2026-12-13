import { Link } from "react-router-dom";

export const PlaneMark = ({ className = "h-8 w-8", color = "#8fb4ff" }) => (
  <svg className={className} viewBox="0 0 32 32" aria-hidden="true"><path d="M3 15 29 3 22 29l-6-10z" fill={color} /><path d="M16 19 29 3 12 15z" fill={color} opacity=".7" /></svg>
);

// Brand lockup. `light` = white wordmark (on dark blue); `tagline` adds "Plan. Explore. Enjoy.".
export default function Logo({ light = false, tagline = false, to = "/", className = "" }) {
  return (
    <Link to={to} aria-label="TripMate home" className={`inline-flex items-center gap-2.5 ${className}`}>
      <PlaneMark className="h-8 w-8" color={light ? "#8fb4ff" : "#3b33c9"} />
      <span className="leading-tight">
        <span className={`block font-display text-[22px] font-extrabold ${light ? "text-white" : "text-ink"}`}>TripMate</span>
        {tagline && <span className="block text-[11px] text-white/70">Plan. Explore. Enjoy.</span>}
      </span>
    </Link>
  );
}
