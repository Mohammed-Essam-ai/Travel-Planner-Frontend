import { read, write } from "../utils/storage";

// The backend has no trips endpoints yet, so saved trips live in localStorage.
// Swap these functions for real requests once the API exists.
const KEY = "tripmate:trips";
const load = () => read(KEY, []);

export const getTrips = async () => load();
export const getTripById = async (id) => load().find((t) => t.id === id) || null;
export const createTrip = async (trip) => {
  const created = { id: `t${Date.now()}`, status: "upcoming", notes: "", createdAt: new Date().toISOString(), ...trip };
  write(KEY, [created, ...load()]);
  return created;
};
export const updateTrip = async (id, patch) => {
  const next = load().map((t) => (t.id === id ? { ...t, ...patch } : t));
  write(KEY, next);
  return next.find((t) => t.id === id) || null;
};
export const deleteTrip = async (id) => write(KEY, load().filter((t) => t.id !== id));
