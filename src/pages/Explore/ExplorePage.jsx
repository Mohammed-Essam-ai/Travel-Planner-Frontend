import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Icon from "../../components/icons/Icon";
import Button from "../../components/common/Button";
import Chip from "../../components/common/Chip";
import { AsyncContent, EmptyState, Notice } from "../../components/common/Feedback";
import PageShell from "../../components/layout/PageShell";
import PageHeader from "../../components/layout/PageHeader";
import PlaceCard from "../../components/cards/PlaceCard";
import SelectInput from "../../components/forms/SelectInput";
import { usePlaces } from "../../hooks/usePlaces";
import { useDebouncedValue } from "../../hooks/useDebouncedValue";
import { useFavorites } from "../../hooks/useFavorites";
import { useReferenceData } from "../../hooks/useReferenceData";

const PAGE_SIZE = 12;

export default function ExplorePage() {
  const [params] = useSearchParams();
  const { interests, interestById } = useReferenceData();
  const fav = useFavorites();
  const [interest, setInterest] = useState(null); // interest id sent as ?interest=
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState(params.get("q") || "");
  const [sort, setSort] = useState("rating");
  const q = useDebouncedValue(query).trim().toLowerCase();

  useEffect(() => { setPage(1); }, [interest]);
  const places = usePlaces({ interest, page, pageSize: PAGE_SIZE });

  // The API has no search or sort parameters, so both apply to the page that is loaded.
  const shown = useMemo(() => {
    const list = (places.data?.results ?? []).filter((p) => !q || `${p.name} ${p.city || ""} ${p.country || ""}`.toLowerCase().includes(q));
    return [...list].sort((a, b) => (sort === "name" ? a.name.localeCompare(b.name) : (b.rating ?? 0) - (a.rating ?? 0)));
  }, [places.data, q, sort]);
  const count = places.data?.count ?? 0;
  const pages = Math.max(1, Math.ceil(count / PAGE_SIZE));

  return (
    <PageShell>
      <PageHeader title="Explore" subtitle="Top-rated destinations picked by TripMate." />
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="relative min-w-0 flex-1"><span className="sr-only">Search destinations</span>
          <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search destinations…" className="h-12 w-full rounded-full border border-line bg-white pl-11 pr-4 text-[15px] outline-none placeholder:text-[#8793bd] focus:border-nile focus:ring-2 focus:ring-nile/30" />
        </label>
        <div className="sm:w-48"><SelectInput aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)} className="!bg-white"><option value="rating">Top rated</option><option value="name">Name A–Z</option></SelectInput></div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 thin-scroll sm:flex-wrap sm:overflow-visible" role="group" aria-label="Filter by interest">
          <Chip tone={interest === null ? "active" : "outline"} onClick={() => setInterest(null)} aria-pressed={interest === null}>All</Chip>
          {interests.map((i) => <Chip key={i.id} tone={interest === i.id ? "active" : "outline"} onClick={() => setInterest(i.id)} aria-pressed={interest === i.id}>{i.label}</Chip>)}
        </div>
        {!places.loading && !places.error && <p className="shrink-0 text-sm text-muted">{shown.length} of {count} destinations</p>}
      </div>
      {q && <Notice icon="info">Search filters the destinations on this page only – the API doesn&rsquo;t provide a search parameter.</Notice>}

      <AsyncContent loading={places.loading} error={places.error} onRetry={places.reload} isEmpty={shown.length === 0}
        empty={<EmptyState icon="search" title="No destinations found" text={q ? "Nothing on this page matches your search." : "Try another category."} action={<Button onClick={() => { setQuery(""); setInterest(null); }}>Reset filters</Button>} />}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((p) => <PlaceCard key={p.id} place={p} tags={(p.interests || []).map((id) => interestById[id]?.label).filter(Boolean)} favorite={fav.isFavorite(p.id)} onToggleFavorite={(x) => fav.toggle(x.id, x.name)} />)}
        </div>
      </AsyncContent>

      {pages > 1 && !places.error && (
        <nav className="flex items-center justify-center gap-3" aria-label="Pagination">
          <Button variant="outline" size="sm" icon="chevron-left" disabled={page <= 1 || places.loading} onClick={() => setPage((p) => p - 1)}>Previous</Button>
          <span className="text-sm text-muted">Page {page} of {pages}</span>
          <Button variant="outline" size="sm" iconRight="chevron-right" disabled={!places.data?.next || places.loading} onClick={() => setPage((p) => p + 1)}>Next</Button>
        </nav>
      )}

      <div className="card flex flex-col items-start justify-between gap-3 rounded-[24px] p-4 sm:flex-row sm:items-center">
        <p className="text-[15px]"><strong className="text-ink">Want more?</strong> Get a personalised plan with places you can save.</p>
        <Button to="/plan" icon="sparkles">Get recommendations</Button>
      </div>
    </PageShell>
  );
}
