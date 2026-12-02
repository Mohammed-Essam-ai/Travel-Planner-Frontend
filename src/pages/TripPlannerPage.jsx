import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Wand2, ArrowRight, Loader2, Globe2, Car, Cloud, BadgeDollarSign } from "lucide-react";
import Sparkle from "../components/common/Sparkle";
import PrefButton from "../components/forms/PrefButton";
import { InterestTile, MoreTile } from "../components/forms/InterestTile";
import { tripTypeIcon, transportIcon } from "../components/forms/preferenceVisuals";
import useOptions from "../hooks/useOptions";
import { getRecommendations } from "../services/recommendationsService";
import { useToast } from "../components/common/Toast";
import { rememberImages, fromSelected } from "../utils/places";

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
  const [f, setF] = useState({ country: state?.country || "Egypt", tripType: "Family", interest: "", transportation: "Plane", budget: "Medium" });
  const [more, setMore] = useState(false);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const visible = more ? options.interests : options.interests.slice(0, 4);

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (f.country.trim().length < 2) err.country = "Enter a country";
    if (!f.interest) err.interest = "Pick one interest to continue";
    setErrors(err);
    if (Object.keys(err).length) { toast("Please complete the highlighted fields", "error"); return; }
    setBusy(true);
    // Budget is optional in the design; the API's default is Medium.
    const request = { country: f.country.trim(), interests: f.interest, transportation: f.transportation, budget_level: f.budget || "Medium", trip_type: f.tripType.toLowerCase() };
    try {
      const plans = await getRecommendations(request);
      plans.forEach((p) => rememberImages((p.selected_places || []).map(fromSelected)));
      sessionStorage.setItem("tripmate:recommendations", JSON.stringify({ request, plans }));
      navigate("/recommendations", { state: { request, plans } });
    } catch (ex) {
      setErrors({ form: ex.message });
      toast("Couldn't get recommendations", "error");
    }
    setBusy(false);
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
          <input value={f.country} onChange={(e) => set("country", e.target.value)} placeholder="Egypt" aria-label="Country" autoComplete="country-name"
            className={`min-h-[52px] w-full rounded-xl border bg-white px-4 text-lg text-[#114e84] outline-none focus:ring-2 focus:ring-[#528ded] ${errors.country ? "border-red-400" : "border-[#e6e5f4]"}`} />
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

        {errors.form && <p className="mt-6 rounded-xl bg-red-50 p-3 text-sm text-red-700" role="alert">{errors.form}</p>}
        <button disabled={busy} className="mt-10 flex min-h-[69px] w-full items-center justify-between rounded-xl bg-[#4339c0] px-6 text-2xl font-semibold text-white shadow-soft transition hover:bg-[#2022b0] disabled:opacity-70 xl:px-[56px]">
          {busy ? <span className="mx-auto flex items-center gap-3"><Loader2 className="animate-spin" /> Building your trip…</span> : <><Wand2 size={26} strokeWidth={1.6} /><span>Get Recommendations</span><ArrowRight size={26} /></>}
        </button>
      </form>
    </>
  );
}
