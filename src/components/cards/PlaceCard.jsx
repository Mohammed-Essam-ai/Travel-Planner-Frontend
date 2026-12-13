import { Link } from "react-router-dom";
import Icon from "../icons/Icon";
import Chip from "../common/Chip";
import PlaceImage from "../common/PlaceImage";

// Destination card (Explore grid, Favorites). `place` is the API Place object.
// Shows only what the API provides (no price / review count fields exist).
export default function PlaceCard({ place, tags = [], favorite = false, onToggleFavorite, badge }) {
  const where = [place.city, place.country].filter(Boolean).join(", ");
  return (
    <article className="card group relative flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-pop">
      <Link to={`/places/${place.id}`} className="block" aria-label={`Open ${place.name}`}>
        <PlaceImage src={place.image_url} name={`${place.name} ${place.city || ""} ${tags.join(" ")}`} className="aspect-[4/3.2] w-full">
          {badge && <span className="absolute left-3 top-3 rounded-full bg-sand-soft px-3 py-1 text-xs font-bold text-sand-ink">{badge}</span>}
        </PlaceImage>
      </Link>
      {onToggleFavorite && (
        <button onClick={() => onToggleFavorite(place)} aria-pressed={favorite} aria-label={favorite ? `Remove ${place.name} from favourites` : `Add ${place.name} to favourites`}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-indigo shadow-soft transition hover:scale-105">
          <Icon name="heart" filled={favorite} className={`h-[18px] w-[18px] ${favorite ? "text-pink-500" : ""}`} />
        </button>
      )}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link to={`/places/${place.id}`} className="font-display text-lg font-bold leading-snug text-ink hover:text-indigo">{place.name}</Link>
        {place.rating != null && <p className="flex items-center gap-1.5 text-sm font-bold text-ink"><Icon name="star" filled className="h-4 w-4 text-sand" />{place.rating}</p>}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1">
          {tags[0] && <Chip>{tags[0]}</Chip>}
          {where && <span className="truncate text-xs text-muted">{where}</span>}
        </div>
      </div>
    </article>
  );
}
