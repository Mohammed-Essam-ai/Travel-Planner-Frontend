// GET /countries/ returns raw dataset values. Tidy them for a <select>:
//  - drop blanks and the literal "nan"; de-duplicate case-insensitively; sort A-Z
//  - keep `value` exactly as the API returned it (it is what /recommendations/ receives)
//  - show ALL-CAPS names ("NIGERIA") in normal capitalisation
const prettifyCaps = (name) => (name === name.toUpperCase() && name.length > 3 ? name.toLowerCase().replace(/(^|[\s-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase()) : name);

export const FALLBACK_COUNTRIES = [{ value: "Egypt", label: "Egypt" }];

export function normalizeCountries(names = []) {
  const seen = new Set();
  const list = [];
  for (const raw of names) {
    const value = String(raw ?? "").trim();
    const key = value.toLowerCase();
    if (!value || ["nan", "null", "none"].includes(key) || seen.has(key)) continue;
    seen.add(key);
    list.push({ value, label: prettifyCaps(value) });
  }
  return list.sort((a, b) => a.label.localeCompare(b.label));
}
