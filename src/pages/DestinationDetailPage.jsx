import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Heart, Star, MapPin, Globe2, Wand2 } from "lucide-react";
import { getPlaceById } from "../services/placesService";
import { SmartImage, Spinner, ErrorState, EmptyState } from "../components/common/Common";
import useFavorites from "../hooks/useFavorites";
import useOptions from "../hooks/useOptions";
import { imageFor } from "../utils/places";
import { gradientFor } from "../utils/trip";

export default function DestinationDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const fav = useFavorites();
  const { interestById } = useOptions();
  const [place, setPlace] = useState(null);
  const [state, setState] = useState("loading");
  const [error, setError] = useState("");

  const load = () => {
    setState("loading");
    getPlaceById(id).then((p) => { setPlace(p); setState("ok"); }).catch((e) => { setError(e.message); setState(e.status === 404 ? "missing" : "error"); });
  };
  useEffect(load, [id]);

  if (state === "loading") return <Spinner />;
  if (state === "error") return <ErrorState message={error || "Couldn't load this destination."} onRetry={load} />;
  if (state === "missing") return <EmptyState title="Destination not found" text="It may have been removed." action={<Link to="/explore" className="btn-primary">Back to Explore</Link>} />;

  const p = place;
  const tags = (p.interests || []).map((i) => interestById[i]).filter(Boolean);
  const where = [p.address, p.city, p.region, p.country].filter(Boolean).join(", ");

  return (
    <div className="mx-auto max-w-5xl">
      <SmartImage src={imageFor(p.id)} gradient={gradientFor(p.name)} alt={p.name} className="h-64 rounded-t-[30px] sm:h-96">
        <button onClick={() => navigate(-1)} aria-label="Back" className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#183057]/80 text-white"><ArrowLeft /></button>
        <button onClick={() => fav.toggle(p.id, p.name)} aria-label={fav.isFavorite(p.id) ? "Remove from favourites" : "Add to favourites"} aria-pressed={fav.isFavorite(p.id)} className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/60"><Heart className={fav.isFavorite(p.id) ? "fill-pink-500 text-pink-500" : "text-white"} /></button>
      </SmartImage>
      <div className="-mt-6 rounded-[30px] bg-[#f5f5f5] p-5 shadow-card sm:p-10">
        <h1 className="text-3xl font-bold text-brand-navy sm:text-5xl">{p.name}</h1>
        {p.rating != null && <p className="mt-2 flex items-center gap-1.5 text-lg text-brand-navy"><Star className="fill-brand-blue text-brand-blue" size={20} /><span className="font-bold">{p.rating}</span></p>}
        {tags.length > 0 && <div className="mt-5 flex flex-wrap gap-3">{tags.map((c) => <span key={c} className="rounded-full bg-[#3f81ea]/35 px-5 py-2 font-bold text-brand-blue">{c}</span>)}</div>}
        <h2 className="mt-8 text-2xl font-bold text-brand-navy">Visit Info</h2>
        <ul className="mt-3 space-y-3 text-lg font-medium text-brand-blue">
          {where && <li className="flex items-start gap-3"><MapPin className="mt-0.5 shrink-0" /> {where}</li>}
          {p.continent && <li className="flex items-center gap-3"><Globe2 /> {p.continent}</li>}
        </ul>
        <button onClick={() => navigate("/plan", { state: { country: p.country } })} className="mt-8 w-full rounded-3xl bg-brand-royal px-8 py-5 text-xl font-bold text-white shadow-soft hover:opacity-90 sm:w-auto"><Wand2 className="mr-2 inline" /> Plan a trip to {p.country || "here"}</button>
      </div>
    </div>
  );
}
