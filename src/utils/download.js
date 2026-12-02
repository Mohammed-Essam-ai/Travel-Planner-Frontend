import { formatEGP } from "./trip";

export function downloadTripPlan(trip) {
  const lines = [`TripMate – ${trip.title}, ${trip.country}`, `${trip.days} days · ${trip.tripType} · by ${trip.transportation} · ${trip.budget} budget`, `Estimated cost: ${formatEGP(trip.cost)}`, ""];
  (trip.itinerary || []).forEach((d) => { lines.push(`Day ${d.day}: ${d.title}`); d.activities.forEach((a) => lines.push(`  - ${a.period}: ${a.text}`)); lines.push(""); });
  if (trip.places?.length) lines.push(`Places: ${trip.places.map((p) => p.name).join(", ")}`, "");
  if (trip.notes) lines.push(`Notes: ${trip.notes}`);
  const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: `${trip.title.replace(/\s+/g, "-").toLowerCase()}-plan.txt` });
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
}
