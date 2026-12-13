export const DEFAULT_API_BASE_URL = "https://travel-planner-backend-production-50620c95.up.railway.app";
export const DEFAULT_CHAT_API_BASE_URL = "https://tripmate-ai-v2-etb7febfaeadezbf.italynorth-01.azurewebsites.net";

// Endpoint paths follow the current API documentation, including its trailing-slash exceptions.
export const ENDPOINTS = {
  register: "/users/register/",
  token: "/users/token/",
  tokenRefresh: "/users/token/refresh/",
  me: "/users/me/",
  updateAccount: "/users/user/update/",
  updateTravelerProfile: "/users/update-traveler-profile/",
  updateTourGuideProfile: "/users/update-tour-guide-profile/",
  tourGuides: "/users/tour-guides/",
  places: "/places/",
  topPlaces: "/places/top/",
  place: (id) => `/places/${id}`,
  options: "/options/",
  countries: "/countries/",
  interests: "/interests/",
  favourites: "/favourites/",
  favourite: (placeId) => `/favourites/${placeId}/`,
  recommendations: "/recommendations/",
  makeTrip: "/make-trip/",
  saveTrip: "/save-trip/",
  savedTrips: "/get-trips/",
  savedTrip: (tripId) => `/get-trip/${tripId}/`,
};
