import { Wallet, Plane, Building2, FerrisWheel, Car, Lightbulb } from "lucide-react";
import { formatEGP } from "../../utils/trip";

// The API returns only a total, so this split is an approximation using the Figma proportions.
const split = [["Flights", 0.58, Plane], ["Hotel", 0.29, Building2], ["Activities", 0.065, FerrisWheel], ["Transport", 0.065, Car]];

function Island() {
  return (
    <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] w-full" viewBox="0 0 320 160" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <path d="M0 110 L50 70 L95 105 L130 80 L175 110 L175 125 L0 125Z" fill="#9db7d9" opacity=".8" />
      <path d="M150 112 L215 78 L270 112 Z" fill="#6f93c4" opacity=".7" />
      <rect y="112" width="320" height="30" fill="#8fd0ee" />
      <path d="M0 138 Q120 118 320 128 L320 160 L0 160Z" fill="#f0dca8" />
      <path d="M255 150 C 250 110, 255 85, 262 62" stroke="#8a5a2b" strokeWidth="7" fill="none" strokeLinecap="round" />
      <g fill="#3f9b4a"><path d="M262 62 C 235 40, 210 52, 205 64 C 225 54, 245 58, 262 62Z" /><path d="M262 62 C 285 36, 312 44, 316 58 C 295 50, 278 56, 262 62Z" /><path d="M262 62 C 250 38, 262 22, 276 18 C 270 34, 268 48, 262 62Z" /><path d="M262 62 C 238 66, 226 84, 228 92 C 242 80, 252 72, 262 62Z" /><path d="M262 62 C 286 66, 298 82, 296 92 C 282 80, 272 72, 262 62Z" /></g>
    </svg>
  );
}

// Right column from pg 2: Estimated Cost · cost breakdown · Trip tip.
export default function CostColumn({ trip }) {
  const total = Number(trip.cost) || 0;
  return (
    <div className="grid min-h-0 gap-[11px] md:grid-cols-2 lg:h-full lg:grid-cols-1 lg:grid-rows-3">
      <section className="shadow-fig flex min-h-0 flex-col overflow-hidden rounded-[30px] bg-[#d9e6fb] p-5 lg:p-[clamp(14px,1.7vw,24px)]">
        <div className="flex items-center gap-4">
          <span className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-[20px] bg-[#ffe8a3]"><Wallet size={34} className="text-[#8a4b0f]" /></span>
          <h2 className="t-28 font-bold text-[#224a8a]">Estimated Cost</h2>
        </div>
        <div className="my-auto py-4 pl-2 text-[#224a8a] lg:pl-[18%]">
          <p className="t-32 font-extrabold leading-[1.2]">{formatEGP(total)}</p>
          <p className="t-22">for a {String(trip.tripType).toLowerCase()} trip</p>
        </div>
      </section>

      <section className="shadow-fig flex min-h-0 flex-col overflow-hidden rounded-[30px] bg-[rgba(217,230,251,0.45)] p-5 lg:p-[clamp(14px,1.7vw,24px)]">
        <ul className="flex min-h-0 flex-1 flex-col justify-between gap-3 text-[#224a8a]">
          {split.map(([label, ratio, Icon]) => (
            <li key={label} className="t-28 flex items-center justify-between gap-3 font-medium">
              <span className="flex min-w-0 items-center gap-2"><Icon className="h-6 w-6 shrink-0 text-[#2f6fd0]" strokeWidth={1.7} />{label === "Hotel" ? `Hotel(${trip.days} night)` : label}</span>
              <span className="shrink-0 tabular-nums">{formatEGP(Math.round(total * ratio))}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 shrink-0 text-xs text-[#224a8a]/70">Approximate split of the estimated total.</p>
      </section>

      <section className="shadow-fig relative min-h-[170px] overflow-hidden rounded-[30px] bg-gradient-to-b from-[#bfe3fb] via-[#e3f2fd] to-[#f7fbff] p-5 md:col-span-2 lg:col-span-1 lg:min-h-0 lg:p-[clamp(14px,1.7vw,24px)]">
        <Island />
        <div className="relative z-10 text-[#183057]">
          <Lightbulb className="mb-1 h-9 w-9 fill-amber-300 text-amber-500" />
          <p className="t-28 font-bold leading-[1.5]">Trip:</p>
          <p className="t-28 font-medium leading-[1.5] text-[#224a8a]">Book in advance for better prices!</p>
        </div>
      </section>
    </div>
  );
}
