import { Link } from "react-router-dom";
import Icon from "../icons/Icon";
import Button from "../common/Button";
import PlaceImage from "../common/PlaceImage";
import { formatEGP, prettify } from "../../utils/format";

// Saved-trip card (Home "Upcoming trips", My Trips). Meta line: "3 days · Couple · By plane".
export default function TripCard({ trip, onDownload, onDelete }) {
  const meta = [trip.days ? `${trip.days} days` : "", trip.tripType, trip.transportation ? `By ${prettify(trip.transportation)}` : ""].filter(Boolean).join(" · ");
  return (
    <article className="card relative flex flex-col overflow-hidden">
      <PlaceImage src={trip.places?.[0]?.image} name={trip.country ? `${trip.title} ${trip.country}` : trip.title} className="h-[150px] w-full sm:h-[168px]">
        <span className="absolute left-3 top-3 rounded-full bg-sand-soft px-3 py-1 text-xs font-bold capitalize text-sand-ink">{trip.status === "upcoming" ? "Upcoming" : trip.status}</span>
      </PlaceImage>
      {onDelete && <button onClick={() => onDelete(trip)} aria-label={`Delete ${trip.title} trip`} className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-muted shadow-soft hover:text-red-600"><Icon name="trash" className="h-4 w-4" /></button>}
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-bold leading-snug">{trip.title}</h3>
          {trip.cost != null ? <span className="shrink-0 font-display text-[17px] font-extrabold text-indigo">{formatEGP(trip.cost)}</span> : null}
        </div>
        {meta && <p className="text-[13px] text-muted">{meta}</p>}
        <div className="mt-auto grid grid-cols-2 gap-2.5">
          <Button to={`/trips/${trip.id}`} size="sm">View plan</Button>
          <Button variant="outline" size="sm" icon="download" onClick={() => onDownload(trip)}>Download</Button>
        </div>
      </div>
    </article>
  );
}
