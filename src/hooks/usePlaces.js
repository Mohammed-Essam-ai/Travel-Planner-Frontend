import { useAsync } from "./useAsync";
import { listPlaces, getPopularPlaces, getPlace } from "../services/places/placesService";

// Data hooks over the places endpoints – pages never call services directly.
// GET /places/?interest&page&page_size  -> { count, next, previous, results }
export const usePlaces = ({ interest = null, page = 1, pageSize = 12 } = {}) =>
  useAsync((signal) => listPlaces({ interest, page, pageSize, signal }), [interest, page, pageSize]);

// "Popular destinations": /places/top, or /places/ sorted by rating when /places/top is broken.
export const usePopularPlaces = (limit = 6) => useAsync(() => getPopularPlaces(limit), [limit]);

// GET /places/{id}. `status` holds the HTTP status of a failure (e.g. 404).
export const usePlace = (id) => useAsync((signal) => getPlace(id, signal), [id]);
