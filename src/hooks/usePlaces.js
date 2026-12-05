import useAsync from "./useAsync";
import { getTopPlaces, getPlaceById } from "../services/placesService";
import { fromTop } from "../utils/places";

// GET /places/top, normalised to the shared card shape.
export function useTopPlaces() {
  const { data, ...rest } = useAsync(async () => (await getTopPlaces()).map(fromTop), []);
  return { places: data ?? [], ...rest };
}
// GET /places/{id}. `status` is the HTTP status of a failure (e.g. 404).
export function usePlace(id) {
  const { data, ...rest } = useAsync(() => getPlaceById(id), [id]);
  return { place: data, ...rest };
}
