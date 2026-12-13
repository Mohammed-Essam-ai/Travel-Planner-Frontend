import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "../../components/icons/Icon";
import Button from "../../components/common/Button";
import { AsyncContent, EmptyState, Spinner } from "../../components/common/Feedback";
import PageShell from "../../components/layout/PageShell";
import UserMenu from "../../components/navigation/UserMenu";
import TripCard from "../../components/cards/TripCard";
import PopularPlaceCard from "../../components/cards/PopularPlaceCard";
import { useAuth } from "../../hooks/useAuth";
import { useTrips } from "../../hooks/useTrips";
import { useToast } from "../../hooks/useToast";
import { usePopularPlaces } from "../../hooks/usePlaces";
import { useReferenceData } from "../../hooks/useReferenceData";
import { downloadTripPlan } from "../../utils/download";

const QUICK_ACTIONS = [
  { to: "/plan", label: "Plan a Trip", icon: "send" }, { to: "/explore", label: "Explore", icon: "compass" },
  { to: "/trips", label: "My Trips", icon: "briefcase" }, { to: "/favorites", label: "Favorites", icon: "heart" },
];
const SectionTitle = ({ title, to, link }) => (
  <div className="mb-3 flex items-center justify-between"><h2 className="font-display text-xl font-bold">{title}</h2><Link to={to} className="text-sm font-bold text-indigo hover:underline">{link}</Link></div>
);

export default function DashboardPage() {
  const { user } = useAuth();
  const { trips, savedTripsLoading } = useTrips();
  const { interestById } = useReferenceData();
  const toast = useToast();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const popular = usePopularPlaces(2);
  const upcoming = trips.filter((t) => t.status === "upcoming" || t.status === "saved").slice(0, 3);

  return (
    <PageShell gap="lg">
      <section>
        <div className="flex items-start justify-between gap-4">
          <div><h1 className="font-display text-[30px] font-extrabold leading-tight sm:text-4xl">Hello, {user.username}</h1><p className="text-[15px] text-muted">Where do you want to go next?</p></div>
          <div className="hidden lg:block"><UserMenu /></div>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); navigate(`/explore${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`); }} className="mt-5 flex gap-3" role="search">
          <label className="relative min-w-0 flex-1"><span className="sr-only">Search destinations</span>
            <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a destination, e.g. Cairo" className="h-12 w-full rounded-full border border-line bg-white pl-11 pr-4 text-[15px] outline-none placeholder:text-[#8793bd] focus:border-nile focus:ring-2 focus:ring-nile/30" />
          </label>
          <Button type="submit" size="md" className="px-7">Search</Button>
        </form>
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {QUICK_ACTIONS.map((a) => (
            <Link key={a.to} to={a.to} className="card flex min-h-[56px] items-center gap-3 rounded-full px-3 font-display text-[15px] font-bold text-ink transition hover:-translate-y-0.5 hover:shadow-pop">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#dde3f9] text-indigo"><Icon name={a.icon} className="h-[18px] w-[18px]" /></span>{a.label}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle title="Upcoming trips" to="/trips" link="See all" />
        {upcoming.length === 0
          ? savedTripsLoading ? <Spinner label="Loading saved trips…" className="py-8" /> : <EmptyState icon="briefcase" title="No upcoming trips" text="Get recommendations and save a plan as a trip – it will show up here." action={<Button to="/plan">Plan a trip</Button>} />
          : <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{upcoming.map((t) => <TripCard key={t.id} trip={t} onDownload={(x) => { downloadTripPlan(x); toast("Plan downloaded"); }} />)}</div>}
      </section>

      <section>
        <SectionTitle title="Popular destinations" to="/explore" link="Explore all" />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            <AsyncContent loading={popular.loading} error={popular.error} onRetry={popular.reload} isEmpty={!popular.data?.length} empty={<div className="sm:col-span-2"><EmptyState icon="compass" title="No destinations yet" text="Check back soon." /></div>}>
              {popular.data?.map((p) => <PopularPlaceCard key={p.id} place={p} tag={interestById[p.interests?.[0]]?.label} />)}
            </AsyncContent>
          </div>
          <div className="flex flex-col justify-between gap-6 rounded-card bg-gradient-to-br from-[#2d44c4] to-indigo p-6 text-white shadow-card">
            <div><h3 className="font-display text-xl font-extrabold text-white">Travel inspiration</h3><p className="mt-2 text-sm leading-relaxed text-white/85">Tell us your trip type, interests and budget. We build the day-by-day plan.</p></div>
            <Button to="/plan" variant="white" size="sm" className="self-start">Get recommendations</Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
