import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { getRecommendations } from "../services/recommendations/recommendationsService";
import { buildRecommendationRequest } from "../utils/recommendations";
import { useAuth } from "../hooks/useAuth";

export const RecommendationsContext = createContext(null);
const KEY = "tripmate.recommendations";
const readStored = () => { try { return JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch { return null; } };

// The latest generated plans ({ form, plans }) flowing Plan → Recommendations → Trip details.
// Kept in sessionStorage so a refresh doesn't lose them; cleared on sign-out.
export function RecommendationsProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [result, setResult] = useState(readStored);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => { if (!isAuthenticated) { setResult(null); sessionStorage.removeItem(KEY); } }, [isAuthenticated]);

  const generate = useCallback(async (form) => {
    setLoading(true); setError("");
    try {
      const { plans, usedFallback, fallbackReason } = await getRecommendations(buildRecommendationRequest(form));
      const next = { form, plans, usedFallback, fallbackReason };
      setResult(next);
      try { sessionStorage.setItem(KEY, JSON.stringify(next)); } catch { /* quota */ }
      return next;
    } catch (e) { setError(e.message); throw e; }
    finally { setLoading(false); }
  }, []);
  const clearError = useCallback(() => setError(""), []);

  const value = useMemo(() => ({ result, loading, error, generate, clearError }), [result, loading, error, generate, clearError]);
  return <RecommendationsContext.Provider value={value}>{children}</RecommendationsContext.Provider>;
}
