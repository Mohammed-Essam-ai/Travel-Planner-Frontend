import { useContext } from "react";
import { RecommendationsContext } from "../context/RecommendationsContext";

export function useRecommendations() {
  const ctx = useContext(RecommendationsContext);
  if (!ctx) throw new Error("useRecommendations must be used inside <RecommendationsProvider>");
  return ctx;
}
