// The backend's list comes straight from its dataset, so tidy it for a <select>:
//  • drop blanks and the literal "nan" (a missing-value artefact)
//  • de-duplicate case-insensitively
//  • keep `value` exactly as the API returned it (it is what /recommendations/ expects),
//    but show ALL-CAPS names ("NIGERIA") in normal capitalisation
//  • sort alphabetically
const prettify = (name) => (name === name.toUpperCase() && name.length > 3 ? name.toLowerCase().replace(/(^|[\s-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase()) : name);

export const FALLBACK_COUNTRIES = [{ value: "Egypt", label: "Egypt" }];

export function normalizeCountries(names = []) {
  const seen = new Set();
  const list = [];
  for (const raw of names) {
    const value = String(raw ?? "").trim();
    const key = value.toLowerCase();
    if (!value || key === "nan" || key === "null" || key === "none" || seen.has(key)) continue;
    seen.add(key);
    list.push({ value, label: prettify(value) });
  }
  return list.sort((a, b) => a.label.localeCompare(b.label));
}
