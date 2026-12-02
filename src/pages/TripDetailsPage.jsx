import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getTripById, updateTrip, deleteTrip } from "../services/tripsService";
import TripPlanView from "../components/trips/TripPlanView";
import DestinationCard from "../components/destinations/DestinationCard";
import { Spinner, EmptyState } from "../components/common/Common";
import useFavorites from "../hooks/useFavorites";
import { useToast } from "../components/common/Toast";
import { downloadTripPlan } from "../utils/download";
import { gradientFor } from "../utils/trip";

// pg 2 for a saved trip (from My Trips).
export default function TripDetailsPage() {
  const { id } = useParams();
  const toast = useToast();
  const navigate = useNavigate();
  const fav = useFavorites();
  const [trip, setTrip] = useState(null);
  const [notes, setNotes] = useState("");
  const [state, setState] = useState("loading");

  useEffect(() => { getTripById(id).then((t) => { setTrip(t); setNotes(t?.notes || ""); setState(t ? "ok" : "missing"); }); }, [id]);

  if (state === "loading") return <Spinner />;
  if (state === "missing") return <div className="mx-auto max-w-lg py-10"><EmptyState title="Trip not found" text="It may have been deleted." action={<Link to="/trips" className="btn-primary">Back to My Trips</Link>} /></div>;

  const change = async (itinerary) => setTrip(await updateTrip(id, { itinerary }));
  const unsave = async () => { if (window.confirm(`Remove your trip to ${trip.title} from My Trips?`)) { await deleteTrip(id); toast("Trip removed", "info"); navigate("/trips"); } };
  const saveNotes = async () => { setTrip(await updateTrip(id, { notes })); toast("Notes saved"); };
  const places = (trip.places || []).map((p) => ({ id: p.id, key: p.id, name: p.name, image: p.image, gradient: gradientFor(p.name), tags: [] }));

  return (
    <div className="space-y-8">
      <TripPlanView trip={trip} saved onItineraryChange={change} onDownload={() => { downloadTripPlan(trip); toast("Plan downloaded"); }} onToggleSave={unsave} />
      <div className="mx-auto max-w-[1390px] space-y-8">
        <section className="rounded-[30px] bg-white p-5 shadow-fig sm:p-6">
          <h2 className="mb-2 text-xl font-bold text-[#224a8a]">Notes</h2>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="Add notes about this trip…" className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:ring-2 focus:ring-[#3f81ea]" />
          <button onClick={saveNotes} className="btn-primary mt-2">Save notes</button>
        </section>
        {places.length > 0 && (
          <section>
            <h2 className="mb-4 text-2xl font-bold text-[#114e84]">Places on this trip</h2>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{places.map((p) => <DestinationCard key={p.key} place={p} favorite={fav.isFavorite(p.id)} onToggle={(x) => fav.toggle(x.id, x.name)} />)}</div>
          </section>
        )}
      </div>
    </div>
  );
}
