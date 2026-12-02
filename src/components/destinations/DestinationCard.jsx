import { Heart, Star, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { SmartImage } from "../common/Common";

// place: {id?, name, image, gradient, rating?, tags[], subtitle?}
// A heart/link only appears when the place has a database id (the API needs it).
export default function DestinationCard({ place: p, favorite, onToggle, rank, footer }) {
  const hasId = p.id != null;
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-[#fdfcff] shadow-card transition hover:-translate-y-1">
      <SmartImage src={p.image} gradient={p.gradient} alt={p.name} className="h-48 sm:h-56">
        {rank && <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#0088ff] text-xl font-bold text-white">{rank}</span>}
        {hasId && onToggle && (
          <button onClick={() => onToggle(p)} aria-label={favorite ? `Remove ${p.name} from favourites` : `Add ${p.name} to favourites`} aria-pressed={favorite}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/70 backdrop-blur transition hover:bg-white">
            <Heart size={22} className={favorite ? "fill-pink-500 text-pink-500" : "text-slate-600"} />
          </button>
        )}
      </SmartImage>
      <div className="flex flex-1 flex-col gap-3 p-5">
        {hasId ? <Link to={`/explore/${p.id}`} className="text-2xl font-bold text-brand-deep hover:underline">{p.name}</Link> : <h3 className="text-2xl font-bold text-brand-deep">{p.name}</h3>}
        {p.subtitle && <p className="flex items-center gap-1.5 text-sm text-slate-500"><MapPin size={15} /> {p.subtitle}</p>}
        {p.rating != null && <div className="flex items-center gap-1.5 text-brand-deep"><Star size={20} className="fill-brand-blue text-brand-blue" /><span className="text-lg font-medium">{p.rating}</span></div>}
        {p.tags?.length > 0 && <div className="flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="rounded-full bg-[#eef1ff] px-3 py-1 text-xs font-medium text-brand-indigo">{t}</span>)}</div>}
        {footer && <div className="mt-auto">{footer}</div>}
      </div>
    </article>
  );
}
