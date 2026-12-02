import { getTokens, updateAccess, clearTokens } from "../utils/tokens";

const PROD_URL = "https://travel-planner-backend-production-50620c95.up.railway.app";
export const API_BASE = (import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? "/api" : PROD_URL)).replace(/\/$/, "");
export const UNAUTHORIZED_EVENT = "tripmate:unauthorized";

export class ApiError extends Error {
  constructor(message, status = 0, data = null) { super(message); this.status = status; this.data = data; }
}

// Turn DRF error bodies ({detail} or {field:[msgs]}) into one readable string.
export function extractMessage(data, status) {
  if (!data) return `Request failed (${status}).`;
  if (typeof data === "string") return data.startsWith("<") ? `Server error (${status}).` : data;
  if (data.detail) return String(data.detail);
  const parts = Object.entries(data).map(([k, v]) => `${k}: ${[].concat(v).join(" ")}`);
  return parts.join(" · ") || `Request failed (${status}).`;
}
// {field: "message"} for per-field form errors.
export const fieldErrors = (err) =>
  err?.data && typeof err.data === "object" && !err.data.detail
    ? Object.fromEntries(Object.entries(err.data).map(([k, v]) => [k, [].concat(v).join(" ")]))
    : {};

let refreshing = null;
async function refreshAccess() {
  const tokens = getTokens();
  if (!tokens?.refresh) return false;
  refreshing ??= fetch(`${API_BASE}/users/token/refresh/`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ refresh: tokens.refresh }) })
    .then(async (r) => { if (!r.ok) return false; const d = await r.json(); updateAccess({ access: d.access, ...(d.refresh ? { refresh: d.refresh } : {}) }); return true; })
    .catch(() => false)
    .finally(() => { refreshing = null; });
  return refreshing;
}

export async function request(path, { method = "GET", body, auth = false, _retried = false } = {}) {
  const headers = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  const tokens = getTokens();
  if (auth && tokens?.access) headers.Authorization = `Bearer ${tokens.access}`;

  let res;
  try { res = await fetch(`${API_BASE}${path}`, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined }); }
  catch { throw new ApiError("Can't reach the server. Check your connection and try again."); }

  if (res.status === 401 && auth && !_retried && (await refreshAccess())) return request(path, { method, body, auth, _retried: true });
  if (res.status === 204) return null;

  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }

  if (!res.ok) {
    if (res.status === 401 && auth) { clearTokens(); window.dispatchEvent(new Event(UNAUTHORIZED_EVENT)); }
    throw new ApiError(extractMessage(data, res.status), res.status, data);
  }
  return data;
}
