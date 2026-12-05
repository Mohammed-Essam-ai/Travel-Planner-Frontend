import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search, Briefcase } from "lucide-react";
import TripCard from "../components/trips/TripCard";
import { Chip, EmptyState } from "../components/common/Common";
import AsyncContent from "../components/common/AsyncContent";
import PageContainer from "../components/common/PageContainer";
import PageHeader from "../components/common/PageHeader";
import { useTrips } from "../hooks/useTrips";
import { useToast } from "../hooks/useToast";
import { downloadTripPlan } from "../utils/download";

const tabs = [["upcoming", "Upcoming"], ["past", "Past"], ["draft", "Drafts"]];

export default function MyTripsPage() {
  const { trips, loading, error, reload, removeTrip } = useTrips();
  const toast = useToast();
  const [tab, setTab] = useState("upcoming");
  const [q, setQ] = useState("");
  const list = useMemo(() => trips.filter((t) => t.status === tab && `${t.title} ${t.country}`.toLowerCase().includes(q.toLowerCase())), [trips, tab, q]);

  const del = async (t) => { if (window.confirm(`Delete your trip to ${t.title}?`)) { await removeTrip(t.id); toast("Trip deleted", "info"); } };

  return (
    <PageContainer>
      <PageHeader title="My Trips" subtitle="Your saved plans in one place." actions={<Link to="/plan" className="btn-primary"><Plus size={16} /> Plan new trip</Link>} />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2">{tabs.map(([k, l]) => <Chip key={k} active={tab === k} onClick={() => setTab(k)}>{l}</Chip>)}</div>
        <label className="relative sm:w-64"><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search trips" className="min-h-[44px] w-full rounded-full bg-white/90 pl-10 pr-4 shadow outline-none focus:ring-2 focus:ring-brand-blue" /></label>
      </div>
      <AsyncContent loading={loading} error={error} onRetry={reload} isEmpty={list.length === 0}
        empty={<EmptyState icon={Briefcase} title={`No ${tab} trips`} text={q ? "No trips match your search." : "Get a recommendation and save it as a trip."} action={<Link to="/plan" className="btn-primary">Plan new trip</Link>} />}>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{list.map((t) => <TripCard key={t.id} trip={t} onDownload={(x) => { downloadTripPlan(x); toast("Plan downloaded"); }} onDelete={del} />)}</div>
      </AsyncContent>
      <div className="flex flex-col items-start justify-between gap-3 rounded-2xl bg-[#eef1ff] p-5 sm:flex-row sm:items-center">
        <p><span className="mr-2">✨</span><strong>Need ideas?</strong> Get new recommendations for your next trip</p>
        <Link to="/plan" className="btn-primary">Plan new trip</Link>
      </div>
    </PageContainer>
  );
}
