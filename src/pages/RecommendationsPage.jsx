import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Star, Pencil, SearchX, Sparkles, Save, CheckCircle2, ArrowRight } from "lucide-react";
import DestinationCard from "../components/destinations/DestinationCard";
import { EmptyState } from "../components/common/Common";
import PageContainer from "../components/common/PageContainer";
import PageHeader from "../components/common/PageHeader";
import { useFavorites } from "../hooks/useFavorites";
import { useTrips } from "../hooks/useTrips";
import { useRecommendations } from "../hooks/useRecommendations";
import { useToast } from "../hooks/useToast";
import { fromSelected } from "../utils/places";
import { formatEGP, planToTrip } from "../utils/trip";

function PlanSection({ plan, index, total }) {
  const fav = useFavorites();
  const { addTrip } = useTrips();
  const toast = useToast();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(null);
  const places = (plan.selected_places || []).map(fromSelected);

  const save = async () => {
    if (saved) return navigate(`/trips/${saved}`);
    const t = await addTrip(planToTrip(plan));
    setSaved(t.id); toast("Trip saved to My Trips");
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-4 rounded-[30px] bg-white/80 p-5 shadow-fig sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-[#3f81ea]">{total > 1 ? `Plan ${index + 1} · ` : ""}{plan.country} · {plan.trip_type} · By {String(plan.transportation).toLowerCase()} · {plan.budget_level} budget</p>
          <p className="mt-1 text-2xl font-extrabold text-[#224a8a] sm:text-3xl">{formatEGP(plan.estimated_total_cost_egp)} <span className="text-base font-medium text-slate-500">· {plan.duration_days} days</span></p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <button onClick={() => navigate(`/recommendations/${index}`)} className="btn-primary !rounded-2xl">View full plan <ArrowRight size={16} /></button>
          <button onClick={save} className="btn-ghost !rounded-2xl">{saved ? <><CheckCircle2 size={16} /> Saved – open</> : <><Save size={16} /> Save as trip</>}</button>
        </div>
      </div>
      {places.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {places.map((p, i) => <DestinationCard key={p.key} rank={i + 1} place={p} favorite={fav.isFavorite(p.id)} onToggle={(x) => fav.toggle(x.id, x.name)} />)}
        </div>
      )}
    </section>
  );
}

// "Top destinations" frame: heading + Change Preferences + ranked place cards.
export default function RecommendationsPage() {
  const { result } = useRecommendations();

  if (!result) return <PageContainer size="narrow"><EmptyState icon={Sparkles} title="No recommendations yet" text="Tell us what you like and we'll build your trip." action={<Link to="/plan" className="btn-primary">Plan a trip</Link>} /></PageContainer>;

  return (
    <PageContainer size="wide" gap="lg" className="lg:px-[17px]">
      <PageHeader tone="deep" icon={Star} title="Top Destinations for You"
        subtitle={`Based on your preferences${result.request ? ` — ${result.request.interests}, ${result.request.country}` : ""}`}
        actions={<Link to="/plan" className="flex min-h-[46px] items-center gap-3 rounded-xl bg-[#faf9ff] px-5 text-sm font-medium text-[#4f477e] shadow-soft hover:bg-white"><Pencil size={16} /> Change Preferences</Link>} />
      {result.plans.length === 0
        ? <EmptyState icon={SearchX} title="No matching trips" text="Try a different interest, budget or transport." action={<Link to="/plan" className="btn-primary">Change preferences</Link>} />
        : result.plans.map((p, i) => <PlanSection key={i} plan={p} index={i} total={result.plans.length} />)}
    </PageContainer>
  );
}
