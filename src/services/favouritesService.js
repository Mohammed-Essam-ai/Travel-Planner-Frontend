import { request } from "./apiClient";

export const getFavourites = () => request("/favourites/", { auth: true });
export const addFavourite = (placeId) => request(`/favourites/${placeId}/`, { method: "POST", auth: true });
export const removeFavourite = (placeId) => request(`/favourites/${placeId}/`, { method: "DELETE", auth: true });
