import { prettify, truncate } from "./format";

// ---- Request ---------------------------------------------------------------------------
// Body for POST /recommendations/ exactly as the docs describe it.
export function buildRecommendationRequest(form) {
  return {
    country: form.country,
    interests: form.interests,
    transportation: form.transportation,
    budget_level: form.budget || "medium", // budget is optional in the UI; "medium" is the form default
    trip_type: form.tripType,
    days: Number(form.days),
  };
}

// ---- Response --------------------------------------------------------------------------
const first = (obj, keys) => keys.map((k) => obj?.[k]).find((v) => v !== undefined && v !== null && v !== "");
const toNumber = (v) => { if (typeof v === "number") return Number.isFinite(v) ? v : null; const n = parseFloat(String(v ?? "").replace(/[^\d.]/g, "")); return Number.isFinite(n) && n >= 0 ? n : null; };

const PERIODS = [["morning", "Morning"], ["afternoon", "Afternoon"], ["evening", "Evening"]];

function normalizePlace(raw, day) {
  if (!raw || typeof raw !== "object") return null;
  const id = first(raw, ["place_id", "id", "attraction_id"]);
  const name = first(raw, ["name", "title"]);
  if (!name) return null;
  return {
    id: id ?? null,
    day: Number(first(raw, ["day", "day_number"])) || day || null,
    name: String(name),
    image: first(raw, ["image_url", "image", "photo"]) || "",
    rating: toNumber(raw.rating),
    aiRating: toNumber(raw.ai_rating),
    tags: Array.isArray(raw.tags) ? raw.tags : [],
    address: first(raw, ["address"]) || "",
  };
}

function normalizeDay(raw, i) {
  const day = Number(first(raw, ["day", "day_number"])) || i + 1;
  const title = first(raw, ["title", "location", "theme", "name"]) || `Day ${day}`;
  let activities = PERIODS.map(([key, label]) => ({ period: label, text: first(raw, [key]) })).filter((a) => typeof a.text === "string" && a.text.trim());
  if (!activities.length && Array.isArray(raw?.activities)) {
    activities = raw.activities.map((a) => ({ period: prettify(a.period || a.time || "Activity"), text: a.text || a.description || a.activity || "" })).filter((a) => a.text);
  }
  const places = (Array.isArray(raw?.places) ? raw.places : []).map((place) => normalizePlace(place, day)).filter(Boolean);
  return {
    day,
    title: String(title),
    activities: activities.map((a, j) => ({ id: `d${day}-${j}`, period: a.period, text: String(a.text).trim() })),
    places,
  };
}

export function normalizePlan(raw, request = {}) {
  if (!raw || typeof raw !== "object") return null;
  const itinerary = (Array.isArray(first(raw, ["itinerary", "days", "daily_itinerary"])) ? first(raw, ["itinerary", "days", "daily_itinerary"]) : []).map(normalizeDay);
  const rawPlaces = first(raw, ["selected_places", "places", "selected_attractions"]);
  const listedPlaces = Array.isArray(rawPlaces) ? rawPlaces.map((place) => normalizePlace(place)).filter(Boolean) : [];
  const places = listedPlaces.length ? listedPlaces : itinerary.flatMap((day) => day.places);
  const locations = [...new Set(itinerary.map((d) => d.title).filter((t) => !/^Day \d+$/.test(t)))];
  const explicitTitle = first(raw, ["title", "name", "destination"]);
  const title = explicitTitle || (locations.length ? locations.slice(0, 2).join(" & ") : null) || first(raw, ["country"]) || request.country || "Your trip";
  const firstText = itinerary.flatMap((d) => d.activities).map((a) => a.text)[0];
  return {
    title: String(title),
    country: first(raw, ["country"]) || request.country || "",
    tripType: first(raw, ["trip_type", "tripType"]) || request.trip_type || "",
    budget: first(raw, ["budget_level", "budget"]) || request.budget_level || "",
    transportation: first(raw, ["transportation"]) || request.transportation || "",
    cost: toNumber(first(raw, ["estimated_total_cost_egp", "estimated_total_trip_egp", "estimated_total_cost", "total_cost", "estimated_cost", "cost"]) ?? raw.trip_cost?.total),
    days: Number(first(raw, ["duration_days", "estimated_duration_days", "duration"])) || (typeof raw.days === "number" ? raw.days : Number(request.days)) || itinerary.length || 0,
    description: first(raw, ["description", "summary"]) || (firstText ? truncate(firstText, 150) : ""),
    itinerary,
    places,
  };
}

// Accepts: an array of plans, a single plan object, or an object wrapping plans.
export function normalizeRecommendations(data, request = {}) {
  const list = Array.isArray(data) ? data : Array.isArray(data?.recommendations) ? data.recommendations : Array.isArray(data?.plans) ? data.plans : data ? [data] : [];
  return list.map((p) => normalizePlan(p, request)).filter((p) => p && (p.itinerary.length || p.places.length || p.cost));
}

// The API finalizes the itinerary but saved trips are stored on this device.
export const planToTrip = (plan) => ({
  title: plan.title, country: plan.country, tripType: plan.tripType, budget: plan.budget, transportation: plan.transportation,
  cost: plan.cost, days: plan.days, description: plan.description, itinerary: plan.itinerary, places: plan.places, notes: "",
});

export function buildTripRequest(plan, selectedPlaceIds) {
  const selectedIds = new Set(selectedPlaceIds);
  const days = plan.itinerary.map((day) => ({
    day: day.day,
    place_ids: day.places.filter((place) => place.id != null && selectedIds.has(place.id)).map((place) => place.id),
  }));
  if (!days.length || !days.some((day) => day.place_ids.length)) {
    throw new Error("Select at least one recommended place before saving the trip.");
  }
  return { tour_guide_id: null, days };
}
