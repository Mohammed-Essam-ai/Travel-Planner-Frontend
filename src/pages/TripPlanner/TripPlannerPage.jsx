import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Icon from "../../components/icons/Icon";
import Button from "../../components/common/Button";
import { PlanHeroScene } from "../../components/art/Scenes";
import Field from "../../components/forms/Field";
import SelectInput from "../../components/forms/SelectInput";
import { useReferenceData } from "../../hooks/useReferenceData";
import { useRecommendations } from "../../hooks/useRecommendations";
import { useToast } from "../../hooks/useToast";
import { TRIP_TYPES, TRANSPORTS, BUDGETS, DEFAULT_PLAN_FORM } from "../../constants/trip";
import { interestVisual } from "./preferenceVisuals";

const Heading = ({ children, note }) => <h3 className="mb-2 text-[13px] font-bold text-ink">{children}{note && <span className="ml-1.5 font-medium text-muted">{note}</span>}</h3>;
const choice = (on) => `relative flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl border text-[13px] font-bold transition ${on ? "border-indigo bg-indigo text-white shadow-soft" : "border-line bg-mist text-[#2a3fa8] hover:bg-white"}`;

// Plan a Trip: full-bleed illustrated hero + "Your Travel Preferences" card. Everything in the form is
// exactly what POST /recommendations/ accepts.
export default function TripPlannerPage() {
  const navigate = useNavigate();
  const { state } = useLocation(); // optional presets: { country, tripType, interests, budget }
  const toast = useToast();
  const ref = useReferenceData();
  const { generate, loading, error, clearError } = useRecommendations();
  const [form, setForm] = useState({ ...DEFAULT_PLAN_FORM, ...(state?.country && { country: state.country }), ...(state?.tripType && { tripType: state.tripType }), ...(state?.budget && { budget: state.budget }), ...(state?.interests && { interests: state.interests }), ...(state?.days && { days: state.days }) });
  const [errors, setErrors] = useState({});
  const [showAll, setShowAll] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  useEffect(() => clearError, [clearError]);

  // Keep a preselected country (e.g. from a place page) selectable even if the API list lacks it.
  const countryOptions = useMemo(() => (!form.country || ref.countries.some((c) => c.value === form.country) ? ref.countries : [{ value: form.country, label: form.country }, ...ref.countries]), [ref.countries, form.country]);
  const tiles = showAll ? ref.interests : ref.interests.slice(0, 4);
  const has = (name) => form.interests.some((i) => i.toLowerCase() === name.toLowerCase());
  const toggleInterest = (name) => set("interests", has(name) ? form.interests.filter((i) => i.toLowerCase() !== name.toLowerCase()) : [...form.interests, name]);

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.country) err.country = "Choose a country";
    if (!form.interests.length) err.interests = "Pick at least one interest";
    if (!Number.isInteger(Number(form.days)) || Number(form.days) < 1 || Number(form.days) > 30) err.days = "Enter between 1 and 30 days";
    setErrors(err);
    if (Object.keys(err).length) return;
    try { await generate(form); navigate("/recommendations"); }
    catch { toast("Couldn't get recommendations", "error"); } // the message is shown from context state below
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[minmax(0,1fr)_minmax(440px,500px)]">
      <section className="relative isolate min-h-[250px] overflow-hidden bg-[#a8c7f4] sm:min-h-[300px]">
        <div className="absolute inset-0 -z-10"><PlanHeroScene /></div>
        <div className="p-6 pt-8 sm:p-10 lg:p-12">
          <h1 className="max-w-[420px] font-display text-[40px] font-extrabold leading-[1.05] sm:text-5xl lg:text-[56px]">Where do you want to go?</h1>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-[#2c3a6e] sm:text-lg">Tell us your travel details, and we will build the perfect trip for you.</p>
        </div>
      </section>

      <section className="bg-app p-3 sm:p-5 lg:py-6 lg:pl-0 lg:pr-5">
        <form onSubmit={submit} noValidate className="flex min-h-full flex-col rounded-[28px] border border-line bg-white p-5 shadow-pop sm:p-6">
          <h2 className="flex items-center gap-2.5 font-display text-xl font-extrabold"><Icon name="sparkles" className="h-5 w-5 text-sand" filled />Your Travel Preferences</h2>

          <div className="mt-4"><Heading>Trip type</Heading>
            <div className="grid grid-cols-4 gap-2">{TRIP_TYPES.map((t) => (
              <button key={t.value} type="button" aria-pressed={form.tripType === t.value} onClick={() => set("tripType", t.value)} className={`${choice(form.tripType === t.value)} flex-col !gap-1 py-2`}><Icon name={t.icon} className="h-[18px] w-[18px]" />{t.label}</button>
            ))}</div>
          </div>

          <Field className="mt-4" label="Country" error={errors.country}>{(id, bad) => (
            <>
              <SelectInput id={id} icon="globe" invalid={bad} loading={ref.countriesLoading} disabled={ref.countriesLoading} value={form.country} onChange={(e) => set("country", e.target.value)}>
                {ref.countriesLoading && <option value={form.country}>Loading countries…</option>}
                {!ref.countriesLoading && countryOptions.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              </SelectInput>
              {ref.countriesError && !ref.countriesLoading && <p className="mt-1 text-xs text-sand-ink">Couldn&rsquo;t load the full country list. <button type="button" onClick={ref.reloadCountries} className="font-bold underline">Try again</button></p>}
            </>
          )}</Field>

          <div className="mt-4"><Heading>Transportation</Heading>
            <div className="grid grid-cols-4 gap-2">{TRANSPORTS.map((t) => (
              <button key={t.value} type="button" aria-label={t.label} aria-pressed={form.transportation === t.value} onClick={() => set("transportation", t.value)} className={choice(form.transportation === t.value)}><Icon name={t.icon} className="h-5 w-5" /></button>
            ))}</div>
          </div>

          <div className="mt-4"><Heading note="(required)">What do you like?</Heading>
            {ref.interestsLoading && <p className="text-sm text-muted">Loading interests…</p>}
            {ref.interestsError && !ref.interestsLoading && <p className="rounded-2xl bg-red-50 p-3 text-sm text-red-700" role="alert">{ref.interestsError} <button type="button" onClick={ref.reloadInterests} className="font-bold underline">Try again</button></p>}
            {ref.interests.length > 0 && (
              <div className="grid grid-cols-5 gap-2">
                {tiles.map((i) => { const v = interestVisual(i.name); const on = has(i.name); return (
                  <button key={i.id} type="button" aria-pressed={on} onClick={() => toggleInterest(i.name)} className="group flex flex-col items-center gap-1.5">
                    <span className={`flex h-14 w-full items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-soft transition ${v.cls} ${on ? "ring-[3px] ring-indigo ring-offset-2 ring-offset-white" : "group-hover:brightness-110"}`}><Icon name={v.icon} className="h-5 w-5" /></span>
                    <span className={`line-clamp-2 text-center text-[11px] leading-tight ${on ? "font-bold text-indigo" : "font-medium text-body"}`}>{i.label}</span>
                  </button>); })}
                {ref.interests.length > 4 && (
                  <button type="button" aria-expanded={showAll} onClick={() => setShowAll((s) => !s)} className="flex flex-col items-center gap-1.5">
                    <span className="flex h-14 w-full items-center justify-center rounded-2xl border-2 border-dashed border-[#b6c4ee] text-indigo hover:bg-mist"><Icon name="plus" className={`h-5 w-5 transition ${showAll ? "rotate-45" : ""}`} /></span>
                    <span className="text-[11px] font-medium text-body">{showAll ? "Less" : "More"}</span>
                  </button>
                )}
              </div>
            )}
            {errors.interests && <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">{errors.interests}</p>}
          </div>

          <div className="mt-4"><Heading note="(optional)">Trip budget</Heading>
            <div className="grid grid-cols-3 gap-2">{BUDGETS.map((b) => (
              <button key={b.value} type="button" aria-pressed={form.budget === b.value} onClick={() => set("budget", form.budget === b.value ? "" : b.value)} className={`${choice(form.budget === b.value)} flex-col !gap-0 py-2 leading-tight`}>
                <span className="text-sm">{b.label}</span><span className={`text-xs font-medium ${form.budget === b.value ? "text-white/85" : "text-muted"}`}>{b.hint}</span>
              </button>
            ))}</div>
          </div>

          <Field className="mt-4" label="Trip duration" error={errors.days}>{(id, bad) => (
            <input id={id} type="number" min="1" max="30" step="1" value={form.days} onChange={(e) => set("days", e.target.value)} aria-invalid={bad} className="h-12 w-full rounded-full border border-line bg-white px-5 text-[15px] outline-none focus:border-nile focus:ring-2 focus:ring-nile/30" />
          )}</Field>

          {error && <p className="mt-4 rounded-2xl bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</p>}
          <div className="mt-auto pt-6">
            <Button type="submit" size="lg" className="w-full" loading={loading} icon={loading ? undefined : "sparkles"} iconRight={loading ? undefined : "arrow-right"}>{loading ? "Building your trip…" : "Get Recommendations"}</Button>
            {loading && <p className="mt-2 text-center text-xs text-muted">This can take a little while – the plan is generated for you.</p>}
          </div>
        </form>
      </section>
    </div>
  );
}
