import { request } from "./apiClient";

// GET /countries/ (public) -> { countries: ["Egypt", "Italy", ...] }
export async function getCountries() {
  const d = await request("/countries/");
  return Array.isArray(d?.countries) ? d.countries : [];
}
