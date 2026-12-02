import { gradientFor } from "./trip";

// Small cache so places we've seen with a photo (recommendations) keep it elsewhere.
const KEY = "tripmate:images";
const imgs = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; } };
export const rememberImages = (places) => {
  const cur = imgs(); let changed = false;
  places.forEach((p) => { if (p.id != null && p.image && cur[p.id] !== p.image) { cur[p.id] = p.image; changed = true; } });
  if (changed) try { localStorage.setItem(KEY, JSON.stringify(cur)); } catch { /* ignore */ }
};
export const imageFor = (id) => imgs()[id] || "";

// Normalisers -> shared card shape {id?, name, image, gradient, rating?, tags[], subtitle?}
export const fromTop = (p) => ({ id: null, key: p.name, name: p.name, rating: p.rating, image: p.link, gradient: gradientFor(p.name), tags: p.Interest || [] });
export const fromSelected = (p) => ({ id: p.place_id ?? p.id, key: p.place_id ?? p.id, name: p.name, image: p.image_url ?? p.image, gradient: gradientFor(p.name), tags: [] });
export const fromFavourite = (f, interestById = {}) => ({
  id: f.place.id, key: f.place.id, name: f.place.name, rating: f.place.rating, image: imageFor(f.place.id), gradient: gradientFor(f.place.name),
  subtitle: [f.place.city, f.place.country].filter(Boolean).join(", "), tags: (f.place.interests || []).map((i) => interestById[i]).filter(Boolean),
});
