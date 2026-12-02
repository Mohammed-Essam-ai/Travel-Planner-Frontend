import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { SearchX, Wand2 } from "lucide-react";
import { getTopPlaces } from "../services/placesService";
import DestinationCard from "../components/destinations/DestinationCard";
import DestinationFilters from "../components/destinations/DestinationFilters";
import { Spinner, ErrorState, EmptyState } from "../components/common/Common";
import { fromTop } from "../utils/places";

export default function ExplorePage() {
  const [params] = useSearchParams();
  const [all, setAll] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState(params.get("q") || "");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("rating");

  const load = () => { setLoading(true); setError(""); getTopPlaces().then((d) => setAll(d.map(fromTop))).catch((e) => setError(e.message)).finally(() => setLoading(false)); };
  useEffect(load, []);

  const categories = useMemo(() => ["All", ...new Set(all.flatMap((p) => p.tags))], [all]);
  const list = useMemo(() => all
    .filter((p) => (category === "All" || p.tags.includes(category)) && p.name.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => (sort === "name" ? a.name.localeCompare(b.name) : (b.rating ?? 0) - (a.rating ?? 0))), [all, query, category, sort]);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header><h1 className="text-3xl font-bold text-brand-ink sm:text-4xl">Explore</h1><p className="text-slate-600">Top-rated destinations picked by TripMate.</p></header>
      <DestinationFilters {...{ query, setQuery, category, setCategory, categories, sort, setSort }} />
      {loading ? <Spinner /> : error ? <ErrorState message={error} onRetry={load} /> : list.length === 0 ?
        <EmptyState icon={SearchX} title="No destinations found" text="Try a different search or category." action={<button className="btn-primary" onClick={() => { setQuery(""); setCategory("All"); }}>Reset filters</button>} /> : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <DestinationCard key={p.key} place={p} />)}</div>
      )}
      <div className="flex flex-col items-start justify-between gap-3 rounded-2xl bg-[#eef1ff] p-5 sm:flex-row sm:items-center">
        <p><strong>Want more?</strong> Get a personalised plan with places you can save.</p>
        <Link to="/plan" className="btn-primary"><Wand2 size={16} /> Get recommendations</Link>
      </div>
    </div>
  );
}
