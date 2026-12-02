import { request } from "./apiClient";

// GET /places/top  (no trailing slash) -> [{ name, rating, link, Interest:[...] }]
export const getTopPlaces = () => request("/places/top");
// GET /places/{id} -> { id, name, country, address, region, city, continent, rating, interests:[ids] }
export const getPlaceById = (id) => request(`/places/${id}`);
