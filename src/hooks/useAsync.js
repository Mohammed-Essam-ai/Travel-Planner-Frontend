import { useCallback, useEffect, useState } from "react";

// Runs an async loader on mount / when deps change -> { data, loading, error, status, reload }.
// The loader receives an AbortSignal so superseded requests are cancelled.
export function useAsync(loader, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: "", status: 0 });
  const [tick, setTick] = useState(0);
  const reload = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    const ctrl = new AbortController();
    setState((s) => ({ ...s, loading: true, error: "", status: 0 }));
    loader(ctrl.signal)
      .then((data) => !ctrl.signal.aborted && setState({ data, loading: false, error: "", status: 0 }))
      .catch((e) => { if (ctrl.signal.aborted || e?.name === "AbortError") return; setState({ data: null, loading: false, error: e.message || "Something went wrong.", status: e.status || 0 }); });
    return () => ctrl.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);

  return { ...state, reload };
}
