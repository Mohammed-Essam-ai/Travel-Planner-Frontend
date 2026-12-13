import { apiRequest } from "../api/client";
import { ENDPOINTS } from "../../constants/api";
import { normalizeCountries } from "../../utils/countries";
import { prettify } from "../../utils/format";

// GET /countries/ -> { countries: [..] }
export async function getCountries() {
  const d = await apiRequest(ENDPOINTS.countries);
  return normalizeCountries(Array.isArray(d?.countries) ? d.countries : []);
}

// GET /interests/ -> [{ id, name }]   (name is the code, e.g. "historic_sites")
export async function getInterests() {
  const d = await apiRequest(ENDPOINTS.interests);
  return (Array.isArray(d) ? d : []).map((i) => ({ id: i.id, name: i.name, label: prettify(i.name) }));
}
