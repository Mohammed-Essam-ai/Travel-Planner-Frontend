import { request } from "./apiClient";

// POST /recommendations/ { country, interests, transportation, budget_level, trip_type } -> [plan]
export async function getRecommendations({ country, interests, transportation, budget_level, trip_type }) {
  const plans = await request("/recommendations/", { method: "POST", body: { country, interests, transportation, budget_level, trip_type } });
  return Array.isArray(plans) ? plans : plans ? [plans] : [];
}
