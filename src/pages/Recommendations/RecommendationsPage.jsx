import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "../../components/icons/Icon";
import Button from "../../components/common/Button";
import Chip from "../../components/common/Chip";
import { EmptyState, Notice } from "../../components/common/Feedback";
import PageShell from "../../components/layout/PageShell";
import PageHeader from "../../components/layout/PageHeader";
import PlanCard from "../../components/cards/PlanCard";
import PlanPlaces from "./PlanPlaces";
import { useRecommendations } from "../../hooks/useRecommendations";
import { useTrips } from "../../hooks/useTrips";
import { useToast } from "../../hooks/useToast";
import { planToTrip } from "../../utils/recommendations";
import { prettify } from "../../utils/format";
import { makeTrip } from "../../services/recommendations/recommendationsService";

// "Top Destinations for You": the plans returned by POST /recommendations/.
export default function RecommendationsPage() {
  const { result } = useRecommendations();
  const { addTrip } = useTrips();
  const toast = useToast();
  const navigate = useNavigate();
  const [savedIds, setSavedIds] = useState({}); // plan index -> saved trip id
  const [selectedByPlan, setSelectedByPlan] = useState({});
  const [savingIds, setSavingIds] = useState({});

  if (!result) return <PageShell size="narrow"><EmptyState icon="sparkles" title="No recommendations yet" text="Tell us what you like and we'll build your trip." action={<Button to="/plan">Plan a trip</Button>} /></PageShell>;
  const { form, plans, usedFallback, fallbackReason } = result;
  const prefs = [form.country, form.tripType, `By ${prettify(form.transportation)}`, form.budget && `${prettify(form.budget)} budget`, ...form.interests.map(prettify)].filter(Boolean);

  const selectedIdsFor = (plan, i) => selectedByPlan[i] ?? plan.places.filter((place) => place.id != null).map((place) => place.id);
  const togglePlace = (plan, i, placeId) => {
    const current = selectedIdsFor(plan, i);
    setSelectedByPlan((selected) => ({
      ...selected,
      [i]: current.includes(placeId) ? current.filter((id) => id !== placeId) : [...current, placeId],
    }));
  };

  const save = async (plan, i) => {
    if (savedIds[i]) return navigate(`/trips/${savedIds[i]}`);
    setSavingIds((s) => ({ ...s, [i]: true }));
    try {
      const finalPlan = await makeTrip(plan, selectedIdsFor(plan, i));
      const trip = addTrip(planToTrip({ ...plan, itinerary: finalPlan.itinerary, places: finalPlan.places, cost: finalPlan.cost, days: finalPlan.days }));
      setSavedIds((s) => ({ ...s, [i]: trip.id }));
      toast("Trip saved to My Trips");
    } catch (e) {
      toast(e?.message || "Couldn't finalize the trip", "error");
    } finally {
      setSavingIds((s) => ({ ...s, [i]: false }));
    }
  };

  return (
    <PageShell gap="lg">
      <PageHeader title="Top Destinations for You" subtitle={`Based on your preferences: ${[...form.interests.map(prettify), form.country].join(", ")}`}
        icon={<span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sand-soft text-sand"><Icon name="star" filled className="h-7 w-7" /></span>}
        actions={<Button to="/plan" variant="outline" icon="pencil">Change Preferences</Button>} />
      {usedFallback && <Notice tone="warn" icon="info">{fallbackReason} These recommendations came from Trip AI.</Notice>}
      <div className="-mt-3 flex flex-wrap gap-2">{prefs.map((p) => <Chip key={p} tone="outline">{p}</Chip>)}</div>

      {plans.length === 0
        ? <EmptyState icon="search" title="No matching trips" text="The recommender didn't return a plan for these preferences. Try another interest, budget or transport." action={<Button to="/plan">Change preferences</Button>} />
        : plans.map((plan, i) => (
          <section key={i} className="space-y-4">
            <PlanCard plan={plan} featured={i === 0} saved={Boolean(savedIds[i])} saving={Boolean(savingIds[i])} onView={() => navigate(`/recommendations/${i}`, { state: { selectedPlaceIds: selectedIdsFor(plan, i) } })} onSave={() => save(plan, i)} />
            <PlanPlaces places={plan.places} selectedPlaceIds={selectedIdsFor(plan, i)} onTogglePlace={(placeId) => togglePlace(plan, i, placeId)} />
          </section>
        ))}
      <p className="text-center text-xs text-muted"><Link to="/plan" className="font-bold text-indigo hover:underline">Plan another trip</Link></p>
    </PageShell>
  );
}
