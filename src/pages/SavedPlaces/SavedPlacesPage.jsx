import { useMemo } from "react";
import Button from "../../components/common/Button";
import { AsyncContent, EmptyState } from "../../components/common/Feedback";
import PageShell from "../../components/layout/PageShell";
import PageHeader from "../../components/layout/PageHeader";
import PlaceCard from "../../components/cards/PlaceCard";
import { useFavorites } from "../../hooks/useFavorites";
import { useReferenceData } from "../../hooks/useReferenceData";

// Favorites: GET /favourites/ (each item embeds the full place).
export default function SavedPlacesPage() {
  const fav = useFavorites();
  const { interestById } = useReferenceData();
  const places = useMemo(() => fav.items.map((f) => f.place).filter(Boolean), [fav.items]);
  return (
    <PageShell>
      <PageHeader title="Favorites" subtitle="Destinations you saved for later." />
      <AsyncContent loading={fav.loading} error={fav.error} onRetry={fav.reload} isEmpty={places.length === 0}
        empty={<EmptyState icon="heart" title="Nothing saved yet" text="Tap the heart on any destination to save it here." action={<Button to="/explore">Explore destinations</Button>} />}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {places.map((p) => <PlaceCard key={p.id} place={p} tags={(p.interests || []).map((id) => interestById[id]?.label).filter(Boolean)} favorite onToggleFavorite={(x) => fav.toggle(x.id, x.name)} />)}
        </div>
      </AsyncContent>
    </PageShell>
  );
}
