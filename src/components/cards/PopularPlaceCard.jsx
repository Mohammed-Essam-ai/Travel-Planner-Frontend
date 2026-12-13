import { Link } from "react-router-dom";
import Icon from "../icons/Icon";
import Chip from "../common/Chip";
import PlaceImage from "../common/PlaceImage";

// Horizontal card used in "Popular destinations" on Home.
export default function PopularPlaceCard({ place, tag }) {
  return (
    <Link to={`/places/${place.id}`} className="card flex overflow-hidden transition hover:-translate-y-0.5 hover:shadow-pop">
      <PlaceImage src={place.image_url} name={`${place.name} ${place.city || ""} ${tag || ""}`} className="w-2/5 shrink-0 sm:w-[38%]" />
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 p-4">
        <h3 className="truncate font-display text-lg font-bold">{place.name}</h3>
        {place.rating != null && <p className="flex items-center gap-1.5 text-sm font-bold text-ink"><Icon name="star" filled className="h-4 w-4 text-sand" />{place.rating}</p>}
        {tag && <Chip className="self-start">{tag}</Chip>}
      </div>
    </Link>
  );
}
