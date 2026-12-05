import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Wand2, ArrowRight, Loader2, Globe2, ChevronDown, Car, Cloud, BadgeDollarSign } from "lucide-react";
import Sparkle from "../components/common/Sparkle";
import PrefButton from "../components/forms/PrefButton";
import { InterestTile, MoreTile } from "../components/forms/InterestTile";
import { tripTypeIcon, transportIcon } from "../components/forms/preferenceVisuals";
import { useOptions } from "../hooks/useOptions";
import { useRecommendations } from "../hooks/useRecommendations";
import { useToast } from "../hooks/useToast";

const budgetHint = { low: "($-$$)", medium: "($$$)", high: "($$$$)" };
const Section = ({ icon: Icon, children, note }) => (
  <h3 className="mb-3 flex items-center gap-2.5 text-xl font-semibold text-[#114e84]"><Icon size={22} strokeWidth={1.6} className="text-[#2a7bd0]" />{children}{note && <span className="ml-1 text-sm font-normal text-slate-500">{note}</span>}</h3>
);

// "Plan a trip" frame: heading over the scenic photo (left) + Your Travel Preferences card (right).
export default function TripPlannerPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const toast = useToast();
  const options = useOptions();
  const { generate, loading: busy, error: formError, clearError } = useRecommendations();
  const [f, setF] = useState({ country: state?.country || "Egypt", tripType: "Family", interest: "", transportation: "Plane", budget: "Medium" });
  const [more, setMore] = useState(false);
  const [errors, setErrors] = useState({});
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));
  useEffect(() => clearError, [clearError]);
  const visible = more ? options.interests : options.interests.slice(0, 4);
  // Countries from GET /countries/. A preselected country (e.g. from a place page) that isn't in the list is kept as an option.
  const countryOptions = useMemo(
    () => (!f.country || options.countries.some((c) => c.value === f.country) ? options.countries : [{ value: f.country, label: f.country }, ...options.countries]),
    [options.countries, f.country]
  );

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!f.country) err.country = "Choose a country";
    if (!f.interest) err.interest = "Pick one interest to continue";
    setErrors(err);
    if (Object.keys(err).length) { toast("Please complete the highlighted fields", "error"); return; }
    // Budget is optional in the design; the API's default is Medium.
    const request = { country: f.country, interests: f.interest, transportation: f.transportation, budget_level: f.budget || "Medium", trip_type: f.tripType.toLowerCase() };
    try { await generate(request); navigate("/recommendations"); }
    catch { toast("Couldn't get recommendations", "error"); } // message is shown from context state below
  };

  return (
    <>
      <section className="px-6 pb-8 pt-6 xl:pb-0 xl:pl-[clamp(24px,5.3vw,77px)] xl:pr-6 xl:pt-[126px]">
        <h1 className="max-w-[460px] text-[clamp(36px,9vw,48px)] font-bold leading-[1.15] text-[#183057] xl:text-[clamp(38px,3.9vw,56px)]">Where do you want to go?</h1>
        <p className="mt-6 max-w-[460px] text-xl font-medium leading-snug text-[#183057] xl:text-2xl">Tell us your travel details,<br />and we&rsquo;ll create the perfect trip for you!</p>
      </section>

      <form onSubmit={submit} noValidate className="mx-4 mb-6 rounded-[30px] bg-[#faf9ff] p-6 shadow-card sm:mx-auto sm:w-full sm:max-w-[700px] sm:p-8 xl:m-0 xl:max-w-none xl:px-[67px] xl:py-[44px]">
        <h2 className="flex items-center gap-3 text-[28px] font-bold text-[#114e84]"><Sparkle size={30} /> Your Travel Preferences</h2>

        <div className="mt-6">
          <h3 className="mb-3 flex items-center gap-3 text-2xl font-medium text-[#114e84]"><Sparkle size={24} />Trip Type</h3>
          <div className="grid grid-cols-4 gap-2 xl:gap-[17px]">
            {options.tripTypes.map((t) => <PrefButton key={t} icon={tripTypeIcon(t)} label={t} selected={f.tripType === t} onClick={() => set("tripType", t)} />)}
          </div>
        </div>

        <div className="mt-6">
          <Section icon={Globe2}>Country</Section>
          <div className="relative">
            <Globe2 size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#528ded]" />
            <select value={f.country} onChange={(e) => set("country", e.target.value)} aria-label="Country" disabled={options.countriesLoading}
              className={`min-h-[52px] w-full appearance-none rounded-xl border bg-white py-3 pl-12 pr-11 text-lg text-[#114e84] outline-none focus:ring-2 focus:ring-[#528ded] disabled:opacity-70 ${errors.country ? "border-red-400" : "border-[#e6e5f4]"}`}>
              {options.countriesLoading && <option value={f.country}>Loading countries…</option>}
              {!options.countriesLoading && !f.country && <option value="" disabled>Select a country</option>}
              {!options.countriesLoading && countryOptions.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
            {options.countriesLoading ? <Loader2 size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 animate-spin text-slate-400" /> : <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />}
          </div>
          {options.countriesError && !options.countriesLoading && (
            <p className="mt-1 text-sm text-amber-700">Couldn&rsquo;t load the full country list. <button type="button" onClick={options.reloadCountries} className="font-semibold underline">Try again</button></p>
          )}
          {errors.country && <p className="mt-1 text-sm text-red-600" role="alert">{errors.country}</p>}
        </div>

        <div className="mt-6">
          <Section icon={Car}>Transportation</Section>
          <div className="grid grid-cols-4 gap-2 xl:gap-[17px]">
            {options.transportations.map((t) => <PrefButton key={t} stacked={false} icon={transportIcon(t)} ariaLabel={t} selected={f.transportation === t} onClick={() => set("transportation", t)} />)}
          </div>
        </div>

        <div className="mt-6">
          <Section icon={Cloud}>What do you like?</Section>
          <div className="grid grid-cols-5 gap-2 xl:gap-[15px]">
            {visible.map((i) => <InterestTile key={i} name={i} selected={f.interest === i} onClick={() => set("interest", i)} />)}
            {options.interests.length > 4 && <MoreTile expanded={more} onClick={() => setMore((m) => !m)} />}
          </div>
          {errors.interest && <p className="mt-2 text-sm text-red-600" role="alert">{errors.interest}</p>}
        </div>

        <div className="mt-6">
          <Section icon={BadgeDollarSign} note="(Optional)">Trip Budget</Section>
          <div className="grid grid-cols-3 gap-2 xl:gap-[28px]">
            {options.budgets.map((b) => (
              <button key={b} type="button" aria-pressed={f.budget === b} onClick={() => set("budget", f.budget === b ? "" : b)}
                className={`flex min-h-[68px] flex-col items-center justify-center rounded-xl border transition ${f.budget === b ? "border-[#528ded] bg-[#528ded] text-white shadow-md" : "border-[#e6e5f4] bg-white text-[#2a7bd0] hover:bg-[#f3f2fc]"}`}>
                <span className="text-lg font-semibold leading-tight">{b}</span>
                {budgetHint[b.toLowerCase()] && <span className={`text-base ${f.budget === b ? "text-white/85" : "text-slate-500"}`}>{budgetHint[b.toLowerCase()]}</span>}
              </button>
            ))}
          </div>
        </div>

        {formError && <p className="mt-6 rounded-xl bg-red-50 p-3 text-sm text-red-700" role="alert">{formError}</p>}
        <button disabled={busy} className="mt-10 flex min-h-[69px] w-full items-center justify-between rounded-xl bg-[#4339c0] px-6 text-2xl font-semibold text-white shadow-soft transition hover:bg-[#2022b0] disabled:opacity-70 xl:px-[56px]">
          {busy ? <span className="mx-auto flex items-center gap-3"><Loader2 className="animate-spin" /> Building your trip…</span> : <><Wand2 size={26} strokeWidth={1.6} /><span>Get Recommendations</span><ArrowRight size={26} /></>}
        </button>
      </form>
    </>
  );
}
