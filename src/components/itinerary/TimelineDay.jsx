import { useState } from "react";
import { Plus, X } from "lucide-react";
import { SmartImage } from "../common/Common";

const periods = ["Morning", "Afternoon", "Evening"];

// One day of the pg 2 itinerary card: thumbnail · "Day N" pill + title · blue-node timeline.
export default function TimelineDay({ day, image, gradient, onAdd, onRemove }) {
  const [adding, setAdding] = useState(false);
  const [text, setText] = useState("");
  const [period, setPeriod] = useState("Morning");
  const submit = (e) => { e.preventDefault(); if (!text.trim()) return; onAdd(day.day, { period, text: text.trim() }); setText(""); setAdding(false); };

  return (
    <section className="grid grid-cols-[84px_1fr] items-start gap-3 sm:grid-cols-[120px_1fr] sm:gap-5 lg:grid-cols-[24%_1fr]">
      <SmartImage src={image} gradient={gradient} alt="" className="aspect-[152/185] w-full rounded-[22px] shadow-[0px_4px_4px_2px_rgba(0,0,0,0.25)] lg:rounded-[30px]" />
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="t-28 rounded-full bg-[#d9e6fb] px-4 py-1 font-medium text-black">Day {day.day}</span>
          <h3 className="t-28 font-bold text-black">{day.title}</h3>
        </div>
        <ul className="mt-3 lg:mt-4">
          {day.activities.length === 0 && <li className="t-24 text-slate-400">No activities yet.</li>}
          {day.activities.map((a, i) => (
            <li key={a.id} className="group relative flex items-start pb-3 lg:pb-4">
              {i < day.activities.length - 1 && <span className="absolute left-[7px] top-[18px] -bottom-1 w-px bg-slate-700" aria-hidden />}
              <span className="relative z-10 mt-[5px] h-[15px] w-[15px] shrink-0 rounded-full bg-[#3f81ea] ring-2 ring-[#3f81ea]/30" aria-hidden />
              <span className="mt-[12px] ml-1 flex w-5 shrink-0 items-center sm:w-[35px]" aria-hidden><span className="h-px flex-1 bg-slate-700" /><span className="-ml-px h-0 w-0 border-y-[4px] border-l-[6px] border-y-transparent border-l-slate-700" /></span>
              <div className="t-24 ml-3 min-w-0 flex-1 font-medium leading-[1.08] text-black sm:ml-5">
                <p className="flex items-center gap-2"><span className="h-[13px] w-[13px] shrink-0 rounded-full bg-[#c9751b]" aria-hidden />{a.period}</p>
                <p className="break-words">{a.text}</p>
              </div>
              <button onClick={() => onRemove(day.day, a.id)} aria-label={`Remove ${a.period} activity`} className="ml-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-400 opacity-60 hover:bg-red-50 hover:text-red-600 hover:opacity-100 focus:opacity-100"><X size={16} /></button>
            </li>
          ))}
        </ul>
        {adding ? (
          <form onSubmit={submit} className="mt-1 flex flex-col gap-2 sm:flex-row">
            <select value={period} onChange={(e) => setPeriod(e.target.value)} aria-label="Time of day" className="min-h-[44px] rounded-xl border border-slate-200 bg-white px-3">{periods.map((p) => <option key={p}>{p}</option>)}</select>
            <input autoFocus value={text} onChange={(e) => setText(e.target.value)} placeholder="Add an activity" className="min-h-[44px] flex-1 rounded-xl border border-slate-200 px-3 outline-none focus:ring-2 focus:ring-[#3f81ea]" />
            <div className="flex gap-2"><button className="btn-primary flex-1"><Plus size={16} /> Add</button><button type="button" onClick={() => setAdding(false)} className="btn-ghost">Cancel</button></div>
          </form>
        ) : (
          <button onClick={() => setAdding(true)} className="flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#2a61ba] hover:underline"><Plus size={16} /> Add activity</button>
        )}
      </div>
    </section>
  );
}
