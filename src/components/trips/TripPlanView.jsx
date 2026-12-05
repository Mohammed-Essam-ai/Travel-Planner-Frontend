import Stepper from "./Stepper";
import TripSummaryPanel from "./TripSummaryPanel";
import CostColumn from "./CostColumn";
import TimelineDay from "../itinerary/TimelineDay";
import { gradientFor } from "../../utils/trip";

// pg 2 "Your Trip": stepper on top, then three columns [summary | itinerary | costs].
// On lg+ the three columns share ONE fixed height (same top, same bottom); a long itinerary
// scrolls inside its card instead of stretching the other two. Below lg everything stacks.
export default function TripPlanView({ trip, saved, onItineraryChange, onDownload, onToggleSave }) {
  const places = trip.places || [];
  const mutate = (fn) => onItineraryChange(trip.itinerary.map(fn));
  const add = (day, { period, text }) => mutate((d) => (d.day === day ? { ...d, activities: [...d.activities, { id: `a${Date.now()}`, period, text }] } : d));
  const remove = (day, id) => mutate((d) => (d.day === day ? { ...d, activities: d.activities.filter((a) => a.id !== id) } : d));

  return (
    <div className="space-y-4 lg:space-y-5">
      <div className="py-2"><Stepper /></div>

      <div className="grid gap-[11px] lg:h-[clamp(720px,calc(100svh-230px),860px)] lg:grid-cols-[412fr_632fr_320fr] lg:grid-rows-[minmax(0,1fr)]">
        <TripSummaryPanel trip={trip} saved={saved} onDownload={onDownload} onToggleSave={onToggleSave} />

        <section className="shadow-fig flex min-h-0 flex-col overflow-hidden rounded-[30px] bg-white" aria-label="Itinerary">
          <div className="thin-scroll flex min-h-0 flex-1 flex-col overflow-y-auto p-5 sm:p-6 lg:py-[2.6%] lg:pl-[3.3%] lg:pr-[2%]" tabIndex={0}>
            {/* my-auto: centred when the itinerary is short, normal flow + scrolling when it is long */}
            <div className="my-auto space-y-8 lg:space-y-[clamp(24px,4.5vh,56px)]">
              {trip.itinerary.length === 0 && <p className="text-center text-slate-500">This plan has no itinerary yet.</p>}
              {trip.itinerary.map((d, i) => {
                const p = places.length ? places[i % places.length] : null;
                return <TimelineDay key={d.day} day={d} image={p?.image} gradient={gradientFor(p?.name || d.title)} onAdd={add} onRemove={remove} />;
              })}
            </div>
          </div>
        </section>

        <CostColumn trip={trip} />
      </div>
    </div>
  );
}
