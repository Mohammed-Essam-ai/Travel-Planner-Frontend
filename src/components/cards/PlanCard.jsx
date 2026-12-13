import Icon from "../icons/Icon";
import Button from "../common/Button";
import Chip from "../common/Chip";
import PlaceImage from "../common/PlaceImage";
import { formatEGP, prettify } from "../../utils/format";

// One recommended plan ("Top Destinations for You" list item). Chips appear only for data the API returned.
export default function PlanCard({ plan, featured = false, saved = false, saving = false, onView, onSave }) {
  const label = [plan.country, plan.tripType, plan.transportation && `By ${prettify(plan.transportation)}`, plan.budget && `${prettify(plan.budget)} budget`].filter(Boolean).join(" · ");
  return (
    <article className={`flex flex-col gap-4 rounded-[24px] bg-white p-3.5 shadow-card sm:flex-row sm:items-stretch sm:gap-5 ${featured ? "border-2 border-indigo" : "border border-[#e8ecf8]"}`}>
      <PlaceImage src={plan.places?.[0]?.image} name={`${plan.title} ${plan.country}`} className="h-44 w-full shrink-0 rounded-[18px] sm:h-auto sm:min-h-[150px] sm:w-[210px]" />
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 py-1">
        <div>
          {label && <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2a3fa8]">{label}</p>}
          <h2 className="mt-1 font-display text-2xl font-extrabold leading-tight">{plan.title}</h2>
          {plan.description && <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">{plan.description}</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          {plan.days > 0 && <Chip>{plan.days} days</Chip>}
          {plan.cost != null ? <Chip>{formatEGP(plan.cost)} est.</Chip> : null}
          {plan.places?.length > 0 && <Chip tone="teal" icon="pin">{plan.places.length} places</Chip>}
        </div>
      </div>
      <div className="flex shrink-0 flex-row gap-2.5 sm:w-[170px] sm:flex-col sm:justify-end">
        <Button size="sm" className="flex-1" iconRight="arrow-right" onClick={onView}>View full plan</Button>
        <Button size="sm" variant="outline" className="flex-1" icon={saved ? "check" : undefined} loading={saving} onClick={onSave}>{saved ? "Saved" : "Save as trip"}</Button>
      </div>
    </article>
  );
}
