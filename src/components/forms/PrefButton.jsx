import { Check } from "lucide-react";

// Square-ish choice button from the Plan a Trip card: icon (+ optional label), blue when selected.
export default function PrefButton({ icon: Icon, label, selected, onClick, ariaLabel, stacked = true }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={selected} aria-label={ariaLabel}
      className={`relative flex min-h-[62px] flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2 transition ${selected ? "border-[#528ded] bg-[#528ded] text-white shadow-md" : "border-[#e6e5f4] bg-[#f3f2fc] text-[#2a7bd0] hover:bg-white"}`}>
      {Icon && <Icon className={stacked ? "h-5 w-5" : "h-7 w-7"} strokeWidth={1.6} style={{ color: selected ? "#fff" : "#8fbbee" }} />}
      {label && <span className="text-[15px] font-medium leading-none">{label}</span>}
      {selected && <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#528ded] shadow ring-1 ring-[#528ded]/40"><Check size={12} strokeWidth={3.5} /></span>}
    </button>
  );
}
