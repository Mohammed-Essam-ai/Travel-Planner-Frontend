import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Button from "../../components/common/Button";
import { EmptyState } from "../../components/common/Feedback";
import PageShell from "../../components/layout/PageShell";
import TripPlanView from "./TripPlanView";
import { useRecommendations } from "../../hooks/useRecommendations";
import { useTrips } from "../../hooks/useTrips";
import { useToast } from "../../hooks/useToast";
import { downloadTripPlan } from "../../utils/download";
import { planToTrip } from "../../utils/recommendations";
import PlanPlaces from "../Recommendations/PlanPlaces";
import { makeTrip } from "../../services/recommendations/recommendationsService";

// A recommended plan that isn't saved yet: /recommendations/:index. "Save Trip" stores it, then opens it.
export default function PlanPreviewPage() {
  const { index } = useParams();
  const { result } = useRecommendations();
  const location = useLocation();
  const { addTrip } = useTrips();
  const toast = useToast();
  const navigate = useNavigate();
  const sourcePlan = result?.plans?.[Number(index)];
  const [trip, setTrip] = useState(() => sourcePlan ? planToTrip(sourcePlan) : null);
  const [selectedPlaceIds, setSelectedPlaceIds] = useState(() => location.state?.selectedPlaceIds ?? sourcePlan?.places.filter((place) => place.id != null).map((place) => place.id) ?? []);
  const [saving, setSaving] = useState(false);

  if (!trip) return <PageShell size="narrow"><EmptyState icon="sparkles" title="Plan not available" text="Generate a new plan to see it here." action={<Button to="/plan">Plan a trip</Button>} /></PageShell>;
  const save = async () => {
    setSaving(true);
    try {
      const finalPlan = await makeTrip(sourcePlan, selectedPlaceIds);
      const finalizedTrip = planToTrip({ ...trip, itinerary: finalPlan.itinerary, places: finalPlan.places, cost: finalPlan.cost, days: finalPlan.days });
      const t = addTrip(finalizedTrip);
      toast("Trip saved to My Trips");
      navigate(`/trips/${t.id}`, { replace: true });
    } catch (e) {
      toast(e?.message || "Couldn't finalize the trip", "error");
    } finally {
      setSaving(false);
    }
  };
  return (
    <PageShell size="wide">
      <TripPlanView trip={trip} saved={false} saving={saving} onItineraryChange={(itinerary) => setTrip((t) => ({ ...t, itinerary }))} onDownload={() => { downloadTripPlan(trip); toast("Plan downloaded"); }} onToggleSave={save} />
      <PlanPlaces places={sourcePlan.places} selectedPlaceIds={selectedPlaceIds} onTogglePlace={(placeId) => setSelectedPlaceIds((ids) => ids.includes(placeId) ? ids.filter((id) => id !== placeId) : [...ids, placeId])} />
    </PageShell>
  );
}
