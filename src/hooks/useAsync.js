import { useCallback, useEffect, useState } from "react";

// Runs an async loader on mount / when deps change and tracks { data, loading, error }.
// Replaces the repeated "useEffect + loading + error" blocks in pages.
export default function useAsync(loader, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: "", status: 0 });
  const [tick, setTick] = useState(0);
  const reload = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    let alive = true;
    setState((s) => ({ ...s, loading: true, error: "", status: 0 }));
    loader()
      .then((data) => alive && setState({ data, loading: false, error: "", status: 0 }))
      .catch((e) => alive && setState({ data: null, loading: false, error: e.message || "Something went wrong.", status: e.status || 0 }));
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);

  return { ...state, reload };
}
