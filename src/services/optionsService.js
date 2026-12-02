import { request } from "./apiClient";
import { optionDefaults } from "../data/optionDefaults";

const names = (list, fallback) => (Array.isArray(list) && list.length ? list.map((x) => x.name).filter(Boolean) : fallback);

// GET /options/ -> { transportations, budgets, tripTypes, interests } each [{id,name}]
// The backend docs say this endpoint currently errors, so callers must tolerate failure.
export async function getOptions() {
  const d = await request("/options/");
  return {
    tripTypes: names(d.tripTypes, optionDefaults.tripTypes),
    interests: names(d.interests, optionDefaults.interests),
    transportations: names(d.transportations, optionDefaults.transportations),
    budgets: names(d.budgets, optionDefaults.budgets),
    interestById: Object.fromEntries((d.interests || []).map((i) => [i.id, i.name])),
  };
}
