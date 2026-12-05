import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { getRecommendations } from "../services/recommendationsService";
import { rememberImages, fromSelected } from "../utils/places";
import { useAuth } from "../hooks/useAuth";

export const RecommendationsContext = createContext(null);
const KEY = "tripmate:recommendations";
const readStored = () => { try { return JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch { return null; } };

// The latest generated plans ({ request, plans }) flowing Plan → Top Destinations → Your Trip.
// Persisted in sessionStorage so a page refresh keeps the results.
export function RecommendationsProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [result, setResult] = useState(readStored);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => { if (!isAuthenticated) { setResult(null); sessionStorage.removeItem(KEY); } }, [isAuthenticated]);

  const generate = useCallback(async (request) => {
    setLoading(true); setError("");
    try {
      const plans = await getRecommendations(request);
      plans.forEach((p) => rememberImages((p.selected_places || []).map(fromSelected)));
      const next = { request, plans };
      setResult(next);
      sessionStorage.setItem(KEY, JSON.stringify(next));
      return next;
    } catch (e) { setError(e.message); throw e; }
    finally { setLoading(false); }
  }, []);
  const clearError = useCallback(() => setError(""), []);

  const value = useMemo(() => ({ result, loading, error, generate, clearError }), [result, loading, error, generate, clearError]);
  return <RecommendationsContext.Provider value={value}>{children}</RecommendationsContext.Provider>;
}
