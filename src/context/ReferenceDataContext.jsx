import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { getCountries, getInterests } from "../services/reference/referenceService";
import { FALLBACK_COUNTRIES } from "../utils/countries";
import { useAuth } from "../hooks/useAuth";

export const ReferenceDataContext = createContext(null);

// Lists that fill the selects/chips: GET /countries/ and GET /interests/ (public endpoints).
// Loaded once after sign-in. They fail independently. If /countries/ is down the select falls back
// to Egypt (the app's default market) with a retry link; interests have no fallback (no invented data).
export function ReferenceDataProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [countries, setCountries] = useState({ list: FALLBACK_COUNTRIES, loading: false, error: "" });
  const [interests, setInterests] = useState({ list: [], loading: false, error: "" });

  const loadCountries = useCallback(async () => {
    setCountries((s) => ({ ...s, loading: true, error: "" }));
    try { const list = await getCountries(); setCountries({ list: list.length ? list : FALLBACK_COUNTRIES, loading: false, error: list.length ? "" : "The country list is empty." }); }
    catch (e) { setCountries({ list: FALLBACK_COUNTRIES, loading: false, error: e.message || "Couldn't load countries." }); }
  }, []);
  const loadInterests = useCallback(async () => {
    setInterests((s) => ({ ...s, loading: true, error: "" }));
    try { setInterests({ list: await getInterests(), loading: false, error: "" }); }
    catch (e) { setInterests({ list: [], loading: false, error: e.message || "Couldn't load interests." }); }
  }, []);
  useEffect(() => { if (isAuthenticated) { loadCountries(); loadInterests(); } }, [isAuthenticated, loadCountries, loadInterests]);

  const value = useMemo(() => ({
    countries: countries.list, countriesLoading: countries.loading, countriesError: countries.error, reloadCountries: loadCountries,
    interests: interests.list, interestsLoading: interests.loading, interestsError: interests.error, reloadInterests: loadInterests,
    interestById: Object.fromEntries(interests.list.map((i) => [i.id, i])),
  }), [countries, interests, loadCountries, loadInterests]);
  return <ReferenceDataContext.Provider value={value}>{children}</ReferenceDataContext.Provider>;
}
