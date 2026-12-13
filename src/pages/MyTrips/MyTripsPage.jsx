import { useState } from "react";
import Button from "../../components/common/Button";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import { EmptyState, ErrorState, Notice, Spinner } from "../../components/common/Feedback";
import PageShell from "../../components/layout/PageShell";
import PageHeader from "../../components/layout/PageHeader";
import TripCard from "../../components/cards/TripCard";
import { useTrips } from "../../hooks/useTrips";
import { useToast } from "../../hooks/useToast";
import { downloadTripPlan } from "../../utils/download";

export default function MyTripsPage() {
  const { trips, removeTrip, savedTripsLoading, savedTripsError, reloadSavedTrips } = useTrips();
  const toast = useToast();
  const [toDelete, setToDelete] = useState(null);
  return (
    <PageShell>
      <PageHeader title="My Trips" subtitle="Your saved plans in one place." actions={<Button to="/plan" icon="plus">Plan new trip</Button>} />
      <Notice icon="info">Trips saved by this browser and trips returned by the account API are shown here. New saves remain local while the backend&rsquo;s save endpoint has a documented validation bug.</Notice>
      {savedTripsError && <ErrorState message={savedTripsError} onRetry={reloadSavedTrips} />}
      {savedTripsLoading && trips.length === 0
        ? <Spinner label="Loading saved trips…" />
        : trips.length === 0
          ? <EmptyState icon="briefcase" title="No trips yet" text="Get recommendations and save a plan as a trip." action={<Button to="/plan">Plan a trip</Button>} />
          : <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{trips.map((t) => <TripCard key={`${t.serverSaved ? "server" : "local"}-${t.id}`} trip={t} onDownload={(x) => { downloadTripPlan(x); toast("Plan downloaded"); }} onDelete={t.serverSaved ? undefined : setToDelete} />)}</div>}
      <ConfirmDialog open={Boolean(toDelete)} danger title="Delete this trip?" text={toDelete ? `"${toDelete.title}" will be removed from this device.` : ""} confirmLabel="Delete"
        onCancel={() => setToDelete(null)} onConfirm={() => { removeTrip(toDelete.id); setToDelete(null); toast("Trip deleted", "info"); }} />
    </PageShell>
  );
}
