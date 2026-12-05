import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import * as tripsService from "../services/tripsService";

export const TripsContext = createContext(null);

// Saved trips, shared by Home, My Trips, Recommendations and the trip pages so a change made
// on one screen shows up everywhere. (Backed by localStorage until the API has trip endpoints.)
export function TripsProvider({ children }) {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try { setTrips(await tripsService.getTrips()); } catch { setError("We couldn't load your trips."); }
    setLoading(false);
  }, []);
  useEffect(() => { load(); }, [load]);

  const addTrip = useCallback(async (data) => { const t = await tripsService.createTrip(data); setTrips((p) => [t, ...p]); return t; }, []);
  const updateTrip = useCallback(async (id, patch) => { const t = await tripsService.updateTrip(id, patch); setTrips((p) => p.map((x) => (x.id === id ? t : x))); return t; }, []);
  const removeTrip = useCallback(async (id) => { await tripsService.deleteTrip(id); setTrips((p) => p.filter((t) => t.id !== id)); }, []);

  const value = useMemo(() => ({ trips, loading, error, reload: load, addTrip, updateTrip, removeTrip }), [trips, loading, error, load, addTrip, updateTrip, removeTrip]);
  return <TripsContext.Provider value={value}>{children}</TripsContext.Provider>;
}
