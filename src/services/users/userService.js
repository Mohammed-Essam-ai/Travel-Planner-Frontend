import { apiRequest } from "../api/client";
import { ENDPOINTS } from "../../constants/api";

// PATCH /users/user/update/ { email?, password? } -> { message, email }
export const updateAccount = (patch) => apiRequest(ENDPOINTS.updateAccount, { method: "PATCH", body: patch, auth: true });
// PATCH /users/update-traveler-profile/ { profile_image?, country?, bio? } -> { message, profile }   (role: traveler)
export const updateTravelerProfile = (patch) => apiRequest(ENDPOINTS.updateTravelerProfile, { method: "PATCH", body: patch, auth: true });
// PATCH /users/update-tour-guide-profile/ { bio?, languages?, interests?, preferred_budget?, phone? } -> { message, profile }   (role: tour_guide)
export const updateTourGuideProfile = (patch) => apiRequest(ENDPOINTS.updateTourGuideProfile, { method: "PATCH", body: patch, auth: true });

// GET /users/tour-guides/ -> profile list (the current response does not include guide IDs).
export async function getTourGuides(signal) {
  const data = await apiRequest(ENDPOINTS.tourGuides, { signal });
  if (!Array.isArray(data)) throw new Error("The tour guide endpoint returned an invalid response.");
  return data;
}
