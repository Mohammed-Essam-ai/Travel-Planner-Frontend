import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import DestinationCard from "../components/destinations/DestinationCard";
import { Chip, EmptyState } from "../components/common/Common";
import AsyncContent from "../components/common/AsyncContent";
import PageContainer from "../components/common/PageContainer";
import PageHeader from "../components/common/PageHeader";
import { useFavorites } from "../hooks/useFavorites";
import { useOptions } from "../hooks/useOptions";
import { fromFavourite } from "../utils/places";

export default function SavedPlacesPage() {
  const fav = useFavorites();
  const { interestById } = useOptions();
  const [cat, setCat] = useState("All");
  const places = useMemo(() => fav.items.filter((f) => f.place).map((f) => fromFavourite(f, interestById)), [fav.items, interestById]);
  const categories = useMemo(() => ["All", ...new Set(places.flatMap((p) => p.tags))], [places]);
  const shown = places.filter((p) => cat === "All" || p.tags.includes(cat));

  return (
    <PageContainer>
      <PageHeader title="Favorites" subtitle="Destinations you saved for later." />
      {categories.length > 1 && <div className="flex flex-wrap gap-2">{categories.map((f) => <Chip key={f} active={cat === f} onClick={() => setCat(f)}>{f}</Chip>)}</div>}
      <AsyncContent loading={fav.loading} error={fav.error} onRetry={fav.reload} isEmpty={shown.length === 0}
        empty={<EmptyState icon={Heart} title="Nothing saved yet" text="Tap the heart on any recommended place to save it here." action={<Link to="/plan" className="btn-primary">Get recommendations</Link>} />}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{shown.map((p) => <DestinationCard key={p.key} place={p} favorite onToggle={(x) => fav.toggle(x.id, x.name)} />)}</div>
      </AsyncContent>
    </PageContainer>
  );
}
