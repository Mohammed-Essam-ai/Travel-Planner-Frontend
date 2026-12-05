import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { SearchX, Wand2 } from "lucide-react";
import DestinationCard from "../components/destinations/DestinationCard";
import DestinationFilters from "../components/destinations/DestinationFilters";
import { EmptyState } from "../components/common/Common";
import AsyncContent from "../components/common/AsyncContent";
import PageContainer from "../components/common/PageContainer";
import PageHeader from "../components/common/PageHeader";
import { useTopPlaces } from "../hooks/usePlaces";

export default function ExplorePage() {
  const [params] = useSearchParams();
  const { places, loading, error, reload } = useTopPlaces();
  const [query, setQuery] = useState(params.get("q") || "");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("rating");

  const categories = useMemo(() => ["All", ...new Set(places.flatMap((p) => p.tags))], [places]);
  const list = useMemo(() => places
    .filter((p) => (category === "All" || p.tags.includes(category)) && p.name.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => (sort === "name" ? a.name.localeCompare(b.name) : (b.rating ?? 0) - (a.rating ?? 0))), [places, query, category, sort]);

  return (
    <PageContainer>
      <PageHeader title="Explore" subtitle="Top-rated destinations picked by TripMate." />
      <DestinationFilters {...{ query, setQuery, category, setCategory, categories, sort, setSort }} />
      <AsyncContent loading={loading} error={error} onRetry={reload} isEmpty={list.length === 0}
        empty={<EmptyState icon={SearchX} title="No destinations found" text="Try a different search or category." action={<button className="btn-primary" onClick={() => { setQuery(""); setCategory("All"); }}>Reset filters</button>} />}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <DestinationCard key={p.key} place={p} />)}</div>
      </AsyncContent>
      <div className="flex flex-col items-start justify-between gap-3 rounded-2xl bg-[#eef1ff] p-5 sm:flex-row sm:items-center">
        <p><strong>Want more?</strong> Get a personalised plan with places you can save.</p>
        <Link to="/plan" className="btn-primary"><Wand2 size={16} /> Get recommendations</Link>
      </div>
    </PageContainer>
  );
}
