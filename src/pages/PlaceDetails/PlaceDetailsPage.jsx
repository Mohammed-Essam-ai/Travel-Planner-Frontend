import { useNavigate, useParams } from "react-router-dom";
import Icon from "../../components/icons/Icon";
import Button from "../../components/common/Button";
import Chip from "../../components/common/Chip";
import PlaceImage from "../../components/common/PlaceImage";
import { AsyncContent, EmptyState } from "../../components/common/Feedback";
import PageShell from "../../components/layout/PageShell";
import { usePlace } from "../../hooks/usePlaces";
import { useFavorites } from "../../hooks/useFavorites";
import { useReferenceData } from "../../hooks/useReferenceData";

// GET /places/{id}. (Not in the reference screens – built from the API docs in the same design language.)
export default function PlaceDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const fav = useFavorites();
  const { interestById } = useReferenceData();
  const place = usePlace(id);
  const notFound = place.status === 404;

  return (
    <PageShell size="medium">
      <button onClick={() => navigate(-1)} className="flex min-h-[44px] items-center gap-2 text-sm font-bold text-indigo hover:underline"><Icon name="arrow-left" className="h-4 w-4" />Back</button>
      <AsyncContent loading={place.loading} error={notFound ? "" : place.error} onRetry={place.reload} isEmpty={notFound || !place.data}
        empty={<EmptyState icon="compass" title="Destination not found" text="It may have been removed." action={<Button to="/explore">Back to Explore</Button>} />}>
        {place.data && (() => {
          const p = place.data;
          const tags = (p.interests || []).map((i) => interestById[i]?.label).filter(Boolean);
          const on = fav.isFavorite(p.id);
          const rows = [["Address", p.address], ["City", p.city], ["Region", p.region], ["Country", p.country], ["Continent", p.continent]].filter(([, v]) => v);
          return (
            <article className="card overflow-hidden rounded-[28px]">
              <PlaceImage src={p.image_url} name={`${p.name} ${p.city || ""} ${tags.join(" ")}`} className="h-60 w-full sm:h-80">
                <button onClick={() => fav.toggle(p.id, p.name)} aria-pressed={on} aria-label={on ? "Remove from favourites" : "Add to favourites"} className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-indigo shadow-soft"><Icon name="heart" filled={on} className={`h-5 w-5 ${on ? "text-pink-500" : ""}`} /></button>
              </PlaceImage>
              <div className="space-y-5 p-5 sm:p-8">
                <div><h1 className="font-display text-3xl font-extrabold sm:text-4xl">{p.name}</h1>
                  {p.rating != null && <p className="mt-2 flex items-center gap-1.5 font-bold text-ink"><Icon name="star" filled className="h-5 w-5 text-sand" />{p.rating}</p>}</div>
                {tags.length > 0 && <div className="flex flex-wrap gap-2">{tags.map((t) => <Chip key={t}>{t}</Chip>)}</div>}
                {rows.length > 0 && <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">{rows.map(([k, v]) => <div key={k} className="flex gap-3"><dt className="w-24 shrink-0 text-sm font-bold text-ink">{k}</dt><dd className="text-sm text-muted">{v}</dd></div>)}</dl>}
                <Button size="lg" icon="sparkles" onClick={() => navigate("/plan", { state: { country: p.country } })}>Plan a trip{p.country ? ` to ${p.country}` : ""}</Button>
              </div>
            </article>
          );
        })()}
      </AsyncContent>
    </PageShell>
  );
}
