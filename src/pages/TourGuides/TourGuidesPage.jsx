import Icon from "../../components/icons/Icon";
import Chip from "../../components/common/Chip";
import { AsyncContent, EmptyState, Notice } from "../../components/common/Feedback";
import PageShell from "../../components/layout/PageShell";
import PageHeader from "../../components/layout/PageHeader";
import SelectInput from "../../components/forms/SelectInput";
import { Checkbox, Toggle } from "../../components/forms/Controls";
import { useReferenceData } from "../../hooks/useReferenceData";
import { useAsync } from "../../hooks/useAsync";
import { getTourGuides } from "../../services/users/userService";
import { LANGUAGES } from "../../constants/languages";
import { prettify } from "../../utils/format";

const LANGUAGE_FILTERS = ["Arabic", "English", "French", "German", "Spanish"];
const LANGUAGE_LABELS = Object.fromEntries(LANGUAGES.map(({ code, label }) => [code, label]));

// The listing endpoint returns profiles but omits guide IDs, so profiles cannot be selected for trips.
export default function TourGuidesPage() {
  const { interests } = useReferenceData();
  const { data, loading, error, reload } = useAsync(getTourGuides);
  const guides = data || [];
  return (
    <PageShell>
      <PageHeader title="Tour Guides" subtitle="Licensed local experts, matched to your trip."
        actions={<div className="w-64"><SelectInput aria-label="Sort guides" disabled icon="filter"><option>Best Match for Your Trip</option></SelectInput></div>} />
      <Notice tone="warn" icon="alert"><strong>Guide profiles do not include IDs.</strong> The API response does not provide guide IDs for selecting a guide on a trip.</Notice>

      <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside aria-label="Guide filters (unavailable)" className="card pointer-events-none select-none space-y-5 rounded-[24px] p-5 opacity-60" aria-disabled="true">
          <div><h3 className="mb-2 text-[13px] font-bold text-ink">City</h3><SelectInput icon="pin" disabled aria-label="City"><option>Any city</option></SelectInput></div>
          <div><h3 className="mb-2 text-[13px] font-bold text-ink">Languages</h3><div className="space-y-1">{LANGUAGE_FILTERS.map((l) => <Checkbox key={l} label={l} checked={false} onChange={() => {}} disabled />)}</div></div>
          <div><h3 className="mb-2 text-[13px] font-bold text-ink">Specialties</h3><div className="flex flex-wrap gap-2">{interests.slice(0, 6).map((i) => <Chip key={i.id} tone="outline">{i.label}</Chip>)}{interests.length === 0 && <span className="text-xs text-muted">—</span>}</div></div>
          <div><div className="mb-2 flex items-center justify-between text-[13px] font-bold text-ink"><span>Daily rate</span><span className="text-indigo">Any</span></div><input type="range" disabled aria-label="Daily rate" className="w-full accent-indigo" /></div>
          <Chip tone="active" icon="star">4.5+ rating</Chip>
          <Toggle icon="shield" label="Ministry Licensed" checked={false} onChange={() => {}} disabled />
        </aside>
        <section aria-label="Tour guide profiles">
          <AsyncContent loading={loading} error={error} onRetry={reload} isEmpty={guides.length === 0} empty={<EmptyState icon="user" title="No guides to show" text="No tour guide profiles are available yet." />}>
            <div className="grid gap-4 sm:grid-cols-2">
              {guides.map((guide, index) => (
                <article key={`${guide.phone || guide.bio || "guide"}-${index}`} className="card space-y-4 rounded-[24px] p-5">
                  <div>
                    <h2 className="font-display text-lg font-bold text-ink">Tour Guide {index + 1}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{guide.bio || "No bio provided."}</p>
                  </div>
                  {Array.isArray(guide.languages) && guide.languages.length > 0 && (
                    <div><h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">Languages</h3><div className="flex flex-wrap gap-2">{guide.languages.map((code) => <Chip key={code}>{LANGUAGE_LABELS[code] || code}</Chip>)}</div></div>
                  )}
                  {Array.isArray(guide.interests) && guide.interests.length > 0 && (
                    <div><h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">Specialties</h3><div className="flex flex-wrap gap-2">{guide.interests.map((interest) => <Chip key={interest} tone="outline">{prettify(interest)}</Chip>)}</div></div>
                  )}
                  {guide.preferred_budget != null && <p className="text-sm text-body"><span className="font-semibold">Preferred budget:</span> {guide.preferred_budget}</p>}
                  {guide.phone && <p className="text-sm text-body"><span className="font-semibold">Phone:</span> {guide.phone}</p>}
                </article>
              ))}
            </div>
          </AsyncContent>
        </section>
      </div>
    </PageShell>
  );
}
