import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import DestinationCard from "../components/destinations/DestinationCard";
import { Chip, Spinner, ErrorState, EmptyState } from "../components/common/Common";
import useFavorites from "../hooks/useFavorites";
import useOptions from "../hooks/useOptions";
import { fromFavourite } from "../utils/places";

export default function SavedPlacesPage() {
  const fav = useFavorites();
  const { interestById } = useOptions();
  const [cat, setCat] = useState("All");
  const places = useMemo(() => fav.items.filter((f) => f.place).map((f) => fromFavourite(f, interestById)), [fav.items, interestById]);
  const categories = useMemo(() => ["All", ...new Set(places.flatMap((p) => p.tags))], [places]);
  const shown = places.filter((p) => cat === "All" || p.tags.includes(cat));

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <header><h1 className="text-3xl font-bold text-brand-ink sm:text-4xl">Favorites</h1><p className="text-slate-500">Destinations you saved for later.</p></header>
      {categories.length > 1 && <div className="flex flex-wrap gap-2">{categories.map((f) => <Chip key={f} active={cat === f} onClick={() => setCat(f)}>{f}</Chip>)}</div>}
      {fav.loading ? <Spinner /> : fav.error ? <ErrorState message={fav.error} onRetry={fav.reload} /> : shown.length === 0 ? (
        <EmptyState icon={Heart} title="Nothing saved yet" text="Tap the heart on any recommended place to save it here." action={<Link to="/plan" className="btn-primary">Get recommendations</Link>} />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{shown.map((p) => <DestinationCard key={p.key} place={p} favorite onToggle={(x) => fav.toggle(x.id, x.name)} />)}</div>
      )}
    </div>
  );
}
