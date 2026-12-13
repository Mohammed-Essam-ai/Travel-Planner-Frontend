import { Link } from "react-router-dom";
import Icon from "../../components/icons/Icon";
import PlaceImage from "../../components/common/PlaceImage";
import { useFavorites } from "../../hooks/useFavorites";

// The places the recommender selected for a plan (each can be favourited when it has a database id).
export default function PlanPlaces({ places = [], selectedPlaceIds = [], onTogglePlace }) {
  const fav = useFavorites();
  if (!places.length) return null;
  const groups = places.reduce((byDay, place) => {
    const day = place.day ?? 0;
    byDay.set(day, [...(byDay.get(day) || []), place]);
    return byDay;
  }, new Map());
  return (
    <div>
      <h3 className="mb-2.5 text-sm font-bold text-ink">Places in this plan</h3>
      {[...groups].map(([day, dayPlaces]) => (
        <div key={day} className="mt-3">
          {day > 0 && <h4 className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">Day {day}</h4>}
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {dayPlaces.map((p) => {
              const hasId = p.id != null;
              const on = hasId && fav.isFavorite(p.id);
              const selected = selectedPlaceIds.includes(p.id);
              return (
                <li key={`${p.id}-${p.name}`} className="card flex items-center gap-3 rounded-2xl p-2.5">
                  <PlaceImage src={p.image} name={p.name} className="h-14 w-14 shrink-0 rounded-xl" />
                  {hasId ? <Link to={`/places/${p.id}`} className="min-w-0 flex-1 truncate text-sm font-bold text-ink hover:text-indigo">{p.name}</Link> : <span className="min-w-0 flex-1 truncate text-sm font-bold text-ink">{p.name}</span>}
                  {hasId && (
                    <button onClick={() => fav.toggle(p.id, p.name)} aria-pressed={on} aria-label={on ? `Remove ${p.name} from favourites` : `Add ${p.name} to favourites`} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-indigo hover:bg-mist">
                      <Icon name="heart" filled={on} className={`h-[18px] w-[18px] ${on ? "text-pink-500" : ""}`} />
                    </button>
                  )}
                  {hasId && onTogglePlace && (
                    <button type="button" onClick={() => onTogglePlace(p.id)} aria-pressed={selected} className={`rounded-full px-3 py-2 text-xs font-bold ${selected ? "bg-indigo text-white" : "bg-mist text-indigo hover:bg-[#e8ecf8]"}`}>
                      {selected ? "Selected" : "Add"}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
