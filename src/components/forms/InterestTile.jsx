import { Check, Plus } from "lucide-react";
import { SmartImage } from "../common/Common";
import { interestPhoto, interestGradient } from "./preferenceVisuals";

// Photo thumbnail + caption ("What do you like?"). Single-select because the API takes one interest.
export function InterestTile({ name, selected, onClick }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={selected} className="group flex flex-col items-center gap-1.5 text-center">
      <span className={`relative block aspect-[86/72] w-full rounded-[14px] transition ${selected ? "ring-[3px] ring-[#528ded] ring-offset-2 ring-offset-[#faf9ff]" : "group-hover:opacity-90"}`}>
        <SmartImage src={interestPhoto(name)} gradient={interestGradient(name)} alt="" className="h-full w-full rounded-[14px]" />
        {selected && <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#528ded] text-white shadow"><Check size={12} strokeWidth={3.5} /></span>}
      </span>
      <span className="text-[13px] font-medium text-[#2a7bd0]">{name}</span>
    </button>
  );
}

// "+ More" tile: reveals the remaining interests.
export function MoreTile({ expanded, onClick }) {
  return (
    <button type="button" onClick={onClick} aria-expanded={expanded} className="flex flex-col items-center gap-1.5 text-center">
      <span className="flex aspect-[86/72] w-full items-center justify-center rounded-[14px] bg-[#ebe9f8] text-[#9bb7e8] transition hover:bg-[#e0def4]"><Plus size={22} className={`transition ${expanded ? "rotate-45" : ""}`} /></span>
      <span className="text-[13px] font-medium text-[#2a7bd0]">{expanded ? "Less" : "+ More"}</span>
    </button>
  );
}
