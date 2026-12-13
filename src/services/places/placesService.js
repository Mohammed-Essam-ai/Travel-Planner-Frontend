import { apiRequest } from "../api/client";
import { ENDPOINTS } from "../../constants/api";

// Both list endpoints share the DRF pagination shape { count, next, previous, results }.
const paged = (d) => (Array.isArray(d) ? { count: d.length, next: null, previous: null, results: d } : { count: d?.count ?? 0, next: d?.next ?? null, previous: d?.previous ?? null, results: d?.results ?? [] });

// GET /places/?interest=<id>&page=<n>&page_size=<n≤50>
export async function listPlaces({ interest, page = 1, pageSize = 12, signal } = {}) {
  return paged(await apiRequest(ENDPOINTS.places, { query: { interest, page, page_size: pageSize }, signal }));
}

// GET /places/top – documented as currently defective on the backend.
export async function getTopPlaces({ page = 1, pageSize = 10 } = {}) {
  return paged(await apiRequest(ENDPOINTS.topPlaces, { query: { page, page_size: pageSize } }));
}

// "Popular destinations": the top-rated endpoint when it works, otherwise the same idea built from
// GET /places/ (highest rating first). Keeps the Home screen working while /places/top is broken.
export async function getPopularPlaces(limit = 6) {
  try {
    const top = await getTopPlaces({ pageSize: limit });
    if (top.results.length) return top.results.slice(0, limit);
  } catch { /* fall through to /places/ */ }
  const all = await listPlaces({ pageSize: 50 });
  return [...all.results].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0)).slice(0, limit);
}

// GET /places/{id}
export const getPlace = (id, signal) => apiRequest(ENDPOINTS.place(id), { signal });
