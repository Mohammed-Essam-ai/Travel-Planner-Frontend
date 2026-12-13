import { apiRequest } from "../api/client";
import { ENDPOINTS } from "../../constants/api";

export const getFavourites = () => apiRequest(ENDPOINTS.favourites, { auth: true });                                   // -> [{ id, place, created_at }]
export const addFavourite = (placeId) => apiRequest(ENDPOINTS.favourite(placeId), { method: "POST", auth: true });      // 201 new / 200 existing
export const removeFavourite = (placeId) => apiRequest(ENDPOINTS.favourite(placeId), { method: "DELETE", auth: true }); // 204
