import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Sparkles } from "lucide-react";
import TripPlanView from "../components/trips/TripPlanView";
import { EmptyState } from "../components/common/Common";
import PageContainer from "../components/common/PageContainer";
import { useRecommendations } from "../hooks/useRecommendations";
import { useTrips } from "../hooks/useTrips";
import { useToast } from "../hooks/useToast";
import { downloadTripPlan } from "../utils/download";
import { planToTrip } from "../utils/trip";

// pg 2 for a generated (not yet saved) recommendation: /recommendations/:index
export default function PlanPreviewPage() {
  const { index } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { result } = useRecommendations();
  const { addTrip } = useTrips();
  const [trip, setTrip] = useState(() => { const p = result?.plans?.[Number(index)]; return p ? planToTrip(p) : null; });
  const [saving, setSaving] = useState(false);

  if (!trip) return <PageContainer size="narrow"><EmptyState icon={Sparkles} title="Plan not available" text="Generate a new plan to see it here." action={<Link to="/plan" className="btn-primary">Plan a trip</Link>} /></PageContainer>;

  const save = async () => {
    if (saving) return;
    setSaving(true);
    const t = await addTrip(trip);
    toast("Trip saved to My Trips");
    navigate(`/trips/${t.id}`, { replace: true });
  };
  return (
    <PageContainer size="wide">
      <TripPlanView trip={trip} saved={false} onItineraryChange={(itinerary) => setTrip((t) => ({ ...t, itinerary }))} onDownload={() => { downloadTripPlan(trip); toast("Plan downloaded"); }} onToggleSave={save} />
    </PageContainer>
  );
}
