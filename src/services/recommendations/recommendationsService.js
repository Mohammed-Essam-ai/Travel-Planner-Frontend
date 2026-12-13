import { ApiError, apiRequest } from "../api/client";
import { requestTripAi } from "../ai/tripAiClient";
import { ENDPOINTS } from "../../constants/api";
import { buildTripRequest, normalizePlan, normalizeRecommendations } from "../../utils/recommendations";
import { prettify } from "../../utils/format";

function normalizeTripAiRecommendations(data, request) {
  const days = Number(request.days);
  const places = (Array.isArray(data?.places) ? data.places : [])
    .map((place) => {
      const id = Number(place?.attraction_id);
      const name = typeof place?.attraction_name === "string" ? place.attraction_name.trim() : "";
      if (!Number.isSafeInteger(id) || id < 1 || !name) return null;
      return {
        place_id: id,
        name,
        ai_rating: place.attraction_rating,
        tags: request.interests,
        image_url: place.image_url || "",
        rating: place.attraction_rating,
        address: place.attraction_address || [place.attraction_city, place.attraction_country].filter(Boolean).join(", "),
      };
    })
    .filter(Boolean);

  if (!places.length) throw new Error("The backup recommender returned no usable places.");

  const placesPerDay = Math.ceil(places.length / days);
  const itinerary = Array.from({ length: days }, (_, index) => ({
    day: index + 1,
    places: places.slice(index * placesPerDay, (index + 1) * placesPerDay),
  }));
  const plans = normalizeRecommendations({
    days,
    count: places.length,
    places,
    itinerary,
    estimated_total_trip_egp: data.estimated_total_trip_egp,
  }, request);

  if (!plans.length) throw new Error("The backup recommender returned an invalid plan.");
  return plans;
}

async function getBackupRecommendations(request) {
  const days = Number(request.days);
  const data = await requestTripAi("/recommend-places", {
    country: request.country || null,
    preferred_types: request.interests.map(prettify),
    budget: prettify(request.budget_level || "medium"),
    trip_type: request.trip_type,
    days,
    top_k: Math.min(days * 4, 50),
  });
  return normalizeTripAiRecommendations(data, request);
}

// Use the planner endpoint first, then the separate Trip AI recommender for upstream failures.
export async function getRecommendations(request) {
  let primaryError;
  try {
    const data = await apiRequest(ENDPOINTS.recommendations, { method: "POST", body: request });
    const plans = normalizeRecommendations(data, request);
    if (plans.length) return { plans, usedFallback: false, fallbackReason: "" };
    primaryError = new Error("The planner endpoint returned no usable recommendations.");
  } catch (error) {
    if (!(error instanceof ApiError) || (error.status !== 0 && error.status < 500)) throw error;
    primaryError = error;
  }

  try {
    const plans = await getBackupRecommendations(request);
    let fallbackReason = "The planner API returned no usable recommendations.";
    if (primaryError instanceof ApiError) {
      fallbackReason = primaryError.status
        ? `The planner API returned an error (${primaryError.status}).`
        : "The planner API could not be reached.";
    }
    return { plans, usedFallback: true, fallbackReason };
  } catch (backupError) {
    const status = primaryError.status ? ` (${primaryError.status})` : "";
    throw new Error(`The planner recommendations service failed${status}; the backup recommender also failed: ${backupError.message}`);
  }
}

// POST /make-trip/ returns the final selected itinerary and its total cost.
export async function makeTrip(plan, selectedPlaceIds) {
  const data = await apiRequest(ENDPOINTS.makeTrip, { method: "POST", body: buildTripRequest(plan, selectedPlaceIds) });
  const finalPlan = normalizePlan(data, {
    country: plan.country,
    trip_type: plan.tripType,
    budget_level: plan.budget,
    transportation: plan.transportation,
    days: plan.days,
  });
  if (!finalPlan?.itinerary.length) throw new Error("The backend returned no finalized itinerary.");
  return finalPlan;
}
