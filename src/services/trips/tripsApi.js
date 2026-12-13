import { apiRequest } from "../api/client";
import { ENDPOINTS } from "../../constants/api";
import { normalizePlan } from "../../utils/recommendations";

function normalizeSavedTrip(data) {
  const plan = normalizePlan(data);
  if (!plan?.itinerary.length || data?.id == null) {
    throw new Error("The saved-trip endpoint returned an invalid trip.");
  }
  return {
    ...plan,
    id: String(data.id),
    title: plan.places[0]?.name ? `Trip to ${plan.places[0].name}` : `Saved trip ${data.id}`,
    status: "saved",
    serverSaved: true,
    createdAt: data.created_at || "",
  };
}

export async function getSavedTrips(signal) {
  const data = await apiRequest(ENDPOINTS.savedTrips, { auth: true, signal });
  if (!Array.isArray(data?.trips)) throw new Error("The saved-trips endpoint returned an invalid response.");
  return data.trips.map(normalizeSavedTrip);
}

export async function getSavedTrip(tripId, signal) {
  const data = await apiRequest(ENDPOINTS.savedTrip(tripId), { auth: true, signal });
  return normalizeSavedTrip(data);
}
