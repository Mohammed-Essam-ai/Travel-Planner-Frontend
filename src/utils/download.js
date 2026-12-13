import { formatEGP, prettify } from "./format";

// Client-side "Download plan": a plain-text file generated in the browser (no API involved).
export function downloadTripPlan(trip) {
  const lines = [
    `TripMate – ${trip.title}${trip.country ? `, ${trip.country}` : ""}`,
    [trip.days ? `${trip.days} days` : "", trip.tripType, trip.transportation ? `by ${trip.transportation}` : "", trip.budget ? `${trip.budget} budget` : ""].filter(Boolean).join(" · "),
    trip.cost ? `Estimated cost: ${formatEGP(trip.cost)}` : "", "",
  ];
  (trip.itinerary || []).forEach((d) => { lines.push(`Day ${d.day}: ${d.title}`); d.activities.forEach((a) => lines.push(`  - ${prettify(a.period)}: ${a.text}`)); lines.push(""); });
  if (trip.places?.length) lines.push(`Places: ${trip.places.map((p) => p.name).join(", ")}`, "");
  if (trip.notes) lines.push(`Notes: ${trip.notes}`);
  const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: `${trip.title.replace(/[^\w]+/g, "-").toLowerCase()}-plan.txt` });
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
}
