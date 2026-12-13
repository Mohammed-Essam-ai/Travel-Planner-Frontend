import { useCallback, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/common/Button";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import { AsyncContent, EmptyState } from "../../components/common/Feedback";
import PageShell from "../../components/layout/PageShell";
import TripPlanView from "./TripPlanView";
import { useTrips } from "../../hooks/useTrips";
import { useAsync } from "../../hooks/useAsync";
import { useToast } from "../../hooks/useToast";
import { downloadTripPlan } from "../../utils/download";
import { getSavedTrip } from "../../services/trips/tripsApi";

// A local trip is editable on this device; server-saved trips are loaded read-only.
export default function TripDetailsPage() {
  const { id } = useParams();
  const { trips, updateTrip, removeTrip } = useTrips();
  const toast = useToast();
  const navigate = useNavigate();
  const [confirm, setConfirm] = useState(false);
  const localTrip = trips.find((t) => t.id === id && !t.serverSaved);
  const loadTrip = useCallback((signal) => id.startsWith("t") ? Promise.resolve(null) : getSavedTrip(id, signal), [id]);
  const savedTrip = useAsync(loadTrip, [id]);
  const trip = localTrip || savedTrip.data;

  if (!trip && savedTrip.loading) return <PageShell size="narrow"><AsyncContent loading /></PageShell>;
  if (!trip && savedTrip.error) return <PageShell size="narrow"><AsyncContent error={savedTrip.error} onRetry={savedTrip.reload} /></PageShell>;
  if (!trip) return <PageShell size="narrow"><EmptyState icon="briefcase" title="Trip not found" text="It may have been deleted." action={<Button to="/trips">Back to My Trips</Button>} /></PageShell>;
  const readOnly = Boolean(trip.serverSaved);
  return (
    <PageShell size="wide">
      <TripPlanView trip={trip} saved readOnly={readOnly} onItineraryChange={readOnly ? undefined : (itinerary) => updateTrip(id, { itinerary })} onDownload={() => { downloadTrip(trip); toast("Plan downloaded"); }} onToggleSave={readOnly ? undefined : () => setConfirm(true)} />
      {!readOnly && <ConfirmDialog open={confirm} danger title="Remove this trip?" text={`"${trip.title}" will be removed from My Trips on this device.`} confirmLabel="Remove trip"
        onCancel={() => setConfirm(false)} onConfirm={() => { removeTrip(id); toast("Trip removed", "info"); navigate("/trips"); }} />
      }
    </PageShell>
  );
}
