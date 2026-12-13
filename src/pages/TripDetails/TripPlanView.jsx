import { useState } from "react";
import Icon from "../../components/icons/Icon";
import Button from "../../components/common/Button";
import Chip from "../../components/common/Chip";
import PlaceImage from "../../components/common/PlaceImage";
import Stepper from "../../components/layout/Stepper";
import Field from "../../components/forms/Field";
import SelectInput from "../../components/forms/SelectInput";
import { TipScene } from "../../components/art/Scenes";
import { formatEGP, prettify } from "../../utils/format";

const PERIODS = ["Morning", "Afternoon", "Evening"];

function DayBlock({ day, image, onRemove }) {
  return (
    <section className="flex gap-4">
      <PlaceImage src={image} name={day.title} className="h-[72px] w-[72px] shrink-0 rounded-2xl" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2.5"><span className="rounded-full bg-indigo px-3.5 py-1 text-[13px] font-bold text-white">Day {day.day}</span><h3 className="font-display text-[17px] font-bold">{day.title}</h3></div>
        {day.places?.length > 0 && (
          <ul className="mt-3 space-y-2">
            {day.places.map((place) => (
              <li key={`${place.id}-${place.name}`} className="rounded-xl bg-mist px-3 py-2">
                <p className="text-sm font-bold text-ink">{place.name}</p>
                {place.address && <p className="mt-0.5 text-xs text-muted">{place.address}</p>}
              </li>
            ))}
          </ul>
        )}
        <ul className="mt-3 border-l-2 border-[#d7dff5] pl-4">
          {day.activities.length === 0 && !day.places?.length && <li className="py-1 text-sm text-muted">No activities yet.</li>}
          {day.activities.map((a) => (
            <li key={a.id} className="group relative pb-3 last:pb-0">
              <span className="absolute -left-[23px] top-1.5 h-2.5 w-2.5 rounded-full bg-nile ring-4 ring-white" aria-hidden />
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0"><p className="text-[15px] font-bold text-ink">{a.period}</p><p className="text-sm leading-relaxed text-muted">{a.text}</p></div>
                {onRemove && <button onClick={() => onRemove(day.day, a.id)} aria-label={`Remove ${a.period} activity on day ${day.day}`} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted opacity-60 hover:bg-red-50 hover:text-red-600 hover:opacity-100 focus:opacity-100"><Icon name="x" className="h-4 w-4" /></button>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function AddActivity({ days, onAdd }) {
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState(days[days.length - 1]?.day ?? 1);
  const [period, setPeriod] = useState("Morning");
  const [text, setText] = useState("");
  if (!days.length) return null;
  const submit = (e) => { e.preventDefault(); if (!text.trim()) return; onAdd(Number(day), period, text.trim()); setText(""); setOpen(false); };
  if (!open) return <button onClick={() => setOpen(true)} className="flex min-h-[44px] items-center gap-2 text-sm font-bold text-indigo hover:underline"><Icon name="plus" className="h-4 w-4" />Add activity <span className="font-medium text-muted">· {days.length} {days.length === 1 ? "day" : "days"} planned</span></button>;
  return (
    <form onSubmit={submit} className="space-y-3 rounded-2xl border border-line bg-mist/60 p-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Day">{(id) => <SelectInput id={id} value={day} onChange={(e) => setDay(e.target.value)}>{days.map((d) => <option key={d.day} value={d.day}>Day {d.day} – {d.title}</option>)}</SelectInput>}</Field>
        <Field label="When">{(id) => <SelectInput id={id} value={period} onChange={(e) => setPeriod(e.target.value)}>{PERIODS.map((p) => <option key={p}>{p}</option>)}</SelectInput>}</Field>
      </div>
      <Field label="Activity">{(id) => <input id={id} autoFocus value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. Felucca ride at sunset" className="h-12 w-full rounded-full border border-line bg-white px-5 text-[15px] outline-none focus:border-nile focus:ring-2 focus:ring-nile/30" />}</Field>
      <div className="flex gap-2"><Button type="submit" size="sm" icon="plus">Add</Button><Button variant="outline" size="sm" onClick={() => setOpen(false)}>Cancel</Button></div>
    </form>
  );
}

// Trip details layout (reference screen 6): stepper · summary header · itinerary | cost + tip.
// `saved` toggles the Save/Saved button; edits go through onItineraryChange.
export default function TripPlanView({ trip, saved, saving = false, readOnly = false, onItineraryChange, onDownload, onToggleSave }) {
  const places = trip.places || [];
  const mutate = (fn) => onItineraryChange?.(trip.itinerary.map(fn));
  const add = (day, period, text) => mutate((d) => (d.day === day ? { ...d, activities: [...d.activities, { id: `a${Date.now()}`, period, text }] } : d));
  const remove = (day, id) => mutate((d) => (d.day === day ? { ...d, activities: d.activities.filter((a) => a.id !== id) } : d));
  const chips = [[trip.days ? `${trip.days} days${trip.tripType ? ` · ${trip.tripType.toLowerCase()}` : ""}` : trip.tripType], [trip.transportation && `By ${prettify(trip.transportation)}`], [trip.budget && `${prettify(trip.budget)} budget`]].map((c) => c[0]).filter(Boolean);

  return (
    <div className="space-y-5">
      <Stepper />
      <header className="card flex flex-col gap-4 rounded-[24px] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#dde3f9] text-indigo"><Icon name="calendar" className="h-6 w-6" /></span>
          <div className="min-w-0"><h1 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">Your Trip Plan · {trip.title}</h1>
            <div className="mt-2 flex flex-wrap gap-2">{chips.map((c) => <Chip key={c}>{c}</Chip>)}</div></div>
        </div>
        <div className={`grid shrink-0 gap-2.5 sm:flex ${onToggleSave ? "grid-cols-2" : "grid-cols-1"}`}>
          <Button icon="download" onClick={onDownload}>Download Plan</Button>
          {onToggleSave && <Button variant="outline" icon="heart" loading={saving} onClick={onToggleSave} aria-pressed={saved}>{saved ? "Saved" : "Save Trip"}</Button>}
        </div>
      </header>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section className="card flex flex-col gap-6 rounded-[24px] p-5 sm:p-6" aria-label="Itinerary">
          {trip.itinerary.length === 0 && <p className="py-8 text-center text-muted">This plan has no day-by-day itinerary.</p>}
          {trip.itinerary.map((d, i) => <DayBlock key={d.day} day={d} image={d.places?.[0]?.image || (places.length ? places[i % places.length].image : "")} onRemove={readOnly ? undefined : remove} />)}
          {!readOnly && <div className="mt-auto"><AddActivity days={trip.itinerary} onAdd={add} /></div>}
        </section>

        <aside className="flex flex-col gap-5">
          {trip.cost != null ? (
            <div className="card rounded-[24px] p-5">
              <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sand-soft text-sand-ink"><Icon name="wallet" className="h-5 w-5" /></span><div><p className="text-xs text-muted">Total trip cost</p><p className="font-display text-2xl font-extrabold text-ink">{formatEGP(trip.cost)}</p></div></div>
            </div>
          ) : null}
          <div className="relative min-h-[190px] flex-1 overflow-hidden rounded-[24px] shadow-card">
            <div className="absolute inset-0"><TipScene /></div>
            <p className="relative p-5 text-[15px] leading-snug text-ink"><strong>Tip:</strong> Book in advance for better prices.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
