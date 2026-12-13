// Locally-created trips live in this browser (localStorage, one list per user) while POST /save-trip/
// is documented as failing for valid requests.
const key = (userId) => `tripmate.trips.${userId}`;
const load = (userId) => { try { return JSON.parse(localStorage.getItem(key(userId)) || "[]"); } catch { return []; } };
const save = (userId, trips) => { try { localStorage.setItem(key(userId), JSON.stringify(trips)); } catch { /* quota */ } return trips; };

export const getTrips = (userId) => load(userId);
export function createTrip(userId, data) {
  const trip = { id: `t${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, status: "upcoming", createdAt: new Date().toISOString(), ...data };
  save(userId, [trip, ...load(userId)]);
  return trip;
}
export function updateTrip(userId, id, patch) {
  const next = load(userId).map((t) => (t.id === id ? { ...t, ...patch } : t));
  save(userId, next);
  return next.find((t) => t.id === id) || null;
}
export const deleteTrip = (userId, id) => save(userId, load(userId).filter((t) => t.id !== id));
