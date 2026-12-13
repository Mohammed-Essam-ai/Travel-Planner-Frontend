import { initials } from "../../utils/format";

const COLORS = ["bg-nile", "bg-sand", "bg-teal-verified", "bg-[#98579e]", "bg-indigo"];
export default function Avatar({ name = "", size = "h-11 w-11 text-base", className = "" }) {
  const hue = [...name].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS.length;
  return <span className={`inline-flex shrink-0 items-center justify-center rounded-full font-bold text-white ${COLORS[hue]} ${size} ${className}`}>{initials(name)}</span>;
}
