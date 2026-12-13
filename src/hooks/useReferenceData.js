import { useContext } from "react";
import { ReferenceDataContext } from "../context/ReferenceDataContext";

export function useReferenceData() {
  const ctx = useContext(ReferenceDataContext);
  if (!ctx) throw new Error("useReferenceData must be used inside <ReferenceDataProvider>");
  return ctx;
}
