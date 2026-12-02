import Stepper from "./Stepper";
import TripSummaryPanel from "./TripSummaryPanel";
import CostColumn from "./CostColumn";
import TimelineDay from "../itinerary/TimelineDay";
import { gradientFor } from "../../utils/trip";

// pg 2 "Your Trip": stepper + [summary | itinerary | cost column], laid out on the Figma 412/632/320 grid.
export default function TripPlanView({ trip, saved, onItineraryChange, onDownload, onToggleSave }) {
  const places = trip.places || [];
  const mutate = (fn) => onItineraryChange(trip.itinerary.map(fn));
  const add = (day, { period, text }) => mutate((d) => (d.day === day ? { ...d, activities: [...d.activities, { id: `a${Date.now()}`, period, text }] } : d));
  const remove = (day, id) => mutate((d) => (d.day === day ? { ...d, activities: d.activities.filter((a) => a.id !== id) } : d));

  return (
    <div className="mx-auto grid max-w-[1390px] gap-[11px] lg:grid-cols-[412fr_632fr_320fr] lg:grid-rows-[auto_1fr]">
      <div className="py-2 lg:col-span-2 lg:pb-[50px] lg:pt-0"><Stepper /></div>
      <div className="lg:col-start-3 lg:row-span-2 lg:row-start-1"><CostColumn trip={trip} /></div>
      <div className="lg:col-start-1 lg:row-start-2"><TripSummaryPanel trip={trip} saved={saved} onDownload={onDownload} onToggleSave={onToggleSave} /></div>
      <section className="shadow-fig flex flex-col justify-around gap-8 rounded-[30px] bg-white p-5 sm:p-6 lg:col-start-2 lg:row-start-2 lg:min-h-[832px] lg:py-[3.2%] lg:pl-[3.3%] lg:pr-[2.5%]" aria-label="Itinerary">
        {trip.itinerary.length === 0 && <p className="text-center text-slate-500">This plan has no itinerary yet.</p>}
        {trip.itinerary.map((d, i) => {
          const p = places.length ? places[i % places.length] : null;
          return <TimelineDay key={d.day} day={d} image={p?.image} gradient={gradientFor(p?.name || d.title)} onAdd={add} onRemove={remove} />;
        })}
      </section>
    </div>
  );
}
