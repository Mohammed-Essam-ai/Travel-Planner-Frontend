import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import * as tripsStorage from "../services/trips/tripsStorage";
import { getSavedTrips } from "../services/trips/tripsApi";
import { useAuth } from "../hooks/useAuth";
import { useAsync } from "../hooks/useAsync";

export const TripsContext = createContext(null);

// Locally-created trips and server-saved trips are shared across trip screens. New saves stay local
// because the documented POST /save-trip/ endpoint currently fails for valid requests.
export function TripsProvider({ children }) {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const [trips, setTrips] = useState([]);
  const loadSavedTrips = useCallback((signal) => userId ? getSavedTrips(signal) : Promise.resolve([]), [userId]);
  const savedTrips = useAsync(loadSavedTrips, [userId]);

  useEffect(() => { setTrips(userId ? tripsStorage.getTrips(userId) : []); }, [userId]);

  const addTrip = useCallback((data) => { const t = tripsStorage.createTrip(userId, data); setTrips((p) => [t, ...p]); return t; }, [userId]);
  const updateTrip = useCallback((id, patch) => {
    if (id == null || !trips.some((trip) => trip.id === id)) return null;
    const t = tripsStorage.updateTrip(userId, id, patch);
    setTrips((p) => p.map((x) => (x.id === id ? t : x)));
    return t;
  }, [trips, userId]);
  const removeTrip = useCallback((id) => {
    if (id == null || !trips.some((trip) => trip.id === id)) return;
    tripsStorage.deleteTrip(userId, id);
    setTrips((p) => p.filter((t) => t.id !== id));
  }, [trips, userId]);

  const allTrips = useMemo(() => [...trips, ...(savedTrips.data || [])], [trips, savedTrips.data]);
  const value = useMemo(() => ({
    trips: allTrips,
    localTrips: trips,
    savedTripsLoading: userId ? savedTrips.loading : false,
    savedTripsError: userId ? savedTrips.error : "",
    reloadSavedTrips: savedTrips.reload,
    addTrip,
    updateTrip,
    removeTrip,
  }), [allTrips, trips, userId, savedTrips.loading, savedTrips.error, savedTrips.reload, addTrip, updateTrip, removeTrip]);
  return <TripsContext.Provider value={value}>{children}</TripsContext.Provider>;
}
