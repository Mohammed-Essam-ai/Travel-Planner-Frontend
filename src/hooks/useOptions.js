import { useEffect, useState } from "react";
import { getOptions } from "../services/optionsService";
import { optionDefaults } from "../data/optionDefaults";

// Shared across components: fetched once, falls back to defaults if /options/ fails.
let cache = null;
let inflight = null;
const base = { ...optionDefaults, interestById: {} };

export default function useOptions() {
  const [options, setOptions] = useState(cache || base);
  useEffect(() => {
    if (cache) return;
    inflight ??= getOptions().then((o) => (cache = o)).catch(() => (cache = base));
    inflight.then(setOptions);
  }, []);
  return options;
}

