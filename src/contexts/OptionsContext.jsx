import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { getOptions } from "../services/optionsService";
import { getCountries } from "../services/countriesService";
import { optionDefaults } from "../data/optionDefaults";
import { normalizeCountries, FALLBACK_COUNTRIES } from "../utils/countries";
import { useAuth } from "../hooks/useAuth";

export const OptionsContext = createContext(null);
const base = { ...optionDefaults, interestById: {} };

// Form option lists, fetched once per session after sign-in:
//  • GET /options/    trip types, interests, transport, budgets  (defaults if it fails)
//  • GET /countries/  countries for the planner's select          (just "Egypt" if it fails)
// The two requests are independent, so one failing never affects the other.
export function OptionsProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [state, setState] = useState({ options: base, loading: false, error: "", isFallback: true });
  const [countries, setCountries] = useState({ list: FALLBACK_COUNTRIES, loading: false, error: "" });

  useEffect(() => {
    if (!isAuthenticated) return undefined;
    let alive = true;
    setState((s) => ({ ...s, loading: true }));
    getOptions()
      .then((options) => alive && setState({ options, loading: false, error: "", isFallback: false }))
      .catch((e) => alive && setState({ options: base, loading: false, error: e.message, isFallback: true }));
    return () => { alive = false; };
  }, [isAuthenticated]);

  const loadCountries = useCallback(async () => {
    setCountries((c) => ({ ...c, loading: true, error: "" }));
    try {
      const list = normalizeCountries(await getCountries());
      setCountries({ list: list.length ? list : FALLBACK_COUNTRIES, loading: false, error: list.length ? "" : "The country list is empty." });
    } catch (e) {
      setCountries({ list: FALLBACK_COUNTRIES, loading: false, error: e.message || "Couldn't load countries." });
    }
  }, []);
  useEffect(() => { if (isAuthenticated) loadCountries(); }, [isAuthenticated, loadCountries]);

  const value = useMemo(() => ({
    ...state.options, loading: state.loading, error: state.error, isFallback: state.isFallback,
    countries: countries.list, countriesLoading: countries.loading, countriesError: countries.error, reloadCountries: loadCountries,
  }), [state, countries, loadCountries]);
  return <OptionsContext.Provider value={value}>{children}</OptionsContext.Provider>;
}
