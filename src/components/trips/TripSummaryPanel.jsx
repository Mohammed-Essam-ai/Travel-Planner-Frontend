import { CalendarDays, CalendarRange, Plane, Download, Heart } from "lucide-react";
import { formatEGP } from "../../utils/trip";

const SackDollar = () => (
  <svg viewBox="0 0 40 40" className="h-8 w-8 sm:h-10 sm:w-10" aria-hidden><path d="M14 6h12l-3 5c6 3 10 9 10 15 0 6-5 9-13 9S7 32 7 26c0-6 4-12 10-15l-3-5Z" fill="#f5c22b" /><text x="20" y="30" textAnchor="middle" fontSize="16" fontWeight="700" fill="#b8820a">$</text></svg>
);

// Left "Your Trip Plan" card from pg 2.
export default function TripSummaryPanel({ trip, saved, onDownload, onToggleSave }) {
  const rows = [
    [<CalendarDays key="a" className="h-8 w-8 text-[#7c8fcf] sm:h-10 sm:w-10" strokeWidth={1.5} />, <span className="t-34 font-bold text-[#183057]">Your Trip Plan</span>],
    [<CalendarRange key="b" className="h-8 w-8 text-[#c9751b] sm:h-10 sm:w-10" strokeWidth={1.8} />, <span className="t-28 font-medium text-[#224a8a]">{trip.days} Day{trip.days === 1 ? "" : "s"} - {trip.tripType}</span>],
    [<Plane key="c" className="h-8 w-8 fill-[#c9751b] text-[#c9751b] sm:h-10 sm:w-10" />, <span className="t-28 font-medium text-[#224a8a]">By {trip.transportation}</span>],
  ];
  return (
    <aside className="shadow-fig relative flex min-h-0 flex-col overflow-y-auto rounded-[30px] bg-[rgba(63,129,234,0.2)] px-6 pb-8 pt-8 sm:px-10 lg:h-full lg:px-[4.2%] lg:pb-5 lg:pt-[clamp(28px,5vh,68px)]">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 lg:gap-[clamp(18px,3.6vh,50px)]">
        {rows.map(([icon, text], i) => <div key={i} className="flex items-center gap-4">{icon}{text}</div>)}
        <div className="flex items-start gap-4">
          <SackDollar />
          <div className="t-28 font-medium leading-[1.2] text-[#224a8a]">Est. Cost<p className="t-32 font-bold">{formatEGP(trip.cost)}</p></div>
        </div>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[clamp(22px,5vh,56px)] lg:grid-cols-1 lg:gap-5">
        <button onClick={onDownload} className="t-28 flex min-h-[60px] w-full items-center justify-center gap-4 rounded-[30px] bg-[rgba(32,34,176,0.86)] font-medium text-white shadow-[0_0_4px_rgba(0,0,0,0.25)] transition hover:bg-[#2022b0] lg:min-h-[clamp(60px,8vh,74px)]"><Download className="h-6 w-6 lg:h-[30px] lg:w-[30px]" /> Download Plan</button>
        <button onClick={onToggleSave} aria-pressed={saved} className={`t-28 flex min-h-[60px] w-full items-center justify-center gap-4 rounded-[30px] border border-[#2a61ba] font-medium shadow-[0_0_4px_2px_rgba(0,0,0,0.25)] transition lg:min-h-[clamp(60px,8vh,74px)] ${saved ? "bg-[rgba(50,113,215,0.3)] text-[#2a61ba]" : "bg-[rgba(50,113,215,0.14)] text-[rgba(42,97,186,0.82)] hover:bg-[rgba(50,113,215,0.25)]"}`}>
          <Heart className={`h-7 w-7 lg:h-[34px] lg:w-[34px] ${saved ? "fill-[#2a61ba]" : ""}`} strokeWidth={1.5} /> {saved ? "Saved" : "Save Trip"}
        </button>
      </div>
      <svg className="pointer-events-none mt-auto hidden w-full shrink-0 pt-4 lg:block" viewBox="0 0 330 70" fill="none" aria-hidden>
        <path d="M2 62 C 60 22, 120 70, 190 44 S 262 20, 292 30" stroke="#2f6fd0" strokeWidth="1.5" />
        <g transform="translate(262 -4) scale(2.4)"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2Z" fill="#2f6fd0" /></g>
      </svg>
    </aside>
  );
}
