// JWT storage. "Remember me" -> localStorage, otherwise sessionStorage.
// Exposes a tiny subscribe API so React (AuthContext) always mirrors the stored tokens,
// including changes made outside React (silent refresh, forced sign-out, another tab).
const KEY = "tripmate:tokens";
const listeners = new Set();
const emit = () => listeners.forEach((l) => l());

const readRaw = () => { try { return localStorage.getItem(KEY) || sessionStorage.getItem(KEY) || null; } catch { return null; } };
let cache = { raw: undefined, value: null };

// Returns the same object while the stored value is unchanged (stable snapshot for useSyncExternalStore).
export const getTokens = () => {
  const raw = readRaw();
  if (raw !== cache.raw) { let value = null; try { value = raw ? JSON.parse(raw) : null; } catch { /* corrupt value */ } cache = { raw, value }; }
  return cache.value;
};

export const subscribeTokens = (listener) => {
  listeners.add(listener);
  const onStorage = (e) => { if (!e.key || e.key === KEY) listener(); };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(listener); window.removeEventListener("storage", onStorage); };
};

export const setTokens = (tokens, remember = true) => {
  (remember ? sessionStorage : localStorage).removeItem(KEY);
  (remember ? localStorage : sessionStorage).setItem(KEY, JSON.stringify(tokens));
  emit();
};
export const updateAccess = (patch) => {
  const store = localStorage.getItem(KEY) ? localStorage : sessionStorage;
  store.setItem(KEY, JSON.stringify({ ...(getTokens() || {}), ...patch }));
  emit();
};
export const clearTokens = () => { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY); emit(); };
