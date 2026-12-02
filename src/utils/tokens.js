// JWT storage. "Remember me" -> localStorage, otherwise sessionStorage.
const KEY = "tripmate:tokens";
export const getTokens = () => {
  try { return JSON.parse(localStorage.getItem(KEY) || sessionStorage.getItem(KEY) || "null"); } catch { return null; }
};
export const setTokens = (tokens, remember = true) => {
  const store = remember ? localStorage : sessionStorage;
  (remember ? sessionStorage : localStorage).removeItem(KEY);
  store.setItem(KEY, JSON.stringify(tokens));
};
export const updateAccess = (patch) => {
  const store = localStorage.getItem(KEY) ? localStorage : sessionStorage;
  const cur = getTokens() || {};
  store.setItem(KEY, JSON.stringify({ ...cur, ...patch }));
};
export const clearTokens = () => { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY); };
