import { useContext } from "react";
import { TripsContext } from "../contexts/TripsContext";

export function useTrips() {
  const ctx = useContext(TripsContext);
  if (!ctx) throw new Error("useTrips must be used inside <TripsProvider>");
  return ctx;
}
export default useTrips;
