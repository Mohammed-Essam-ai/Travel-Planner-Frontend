import { DEFAULT_API_BASE_URL, ENDPOINTS } from "../../constants/api";
import { getTokens, updateAccessToken, clearTokens } from "../auth/tokenStorage";

const configured = (import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL).replace(/\/$/, "");
export const API_BASE_URL = import.meta.env.DEV ? "/api" : configured;

export class ApiError extends Error {
  constructor(message, status = 0, data = null) {
    super(message); this.name = "ApiError"; this.status = status; this.data = data;
    // DRF-style validation errors: { field: ["message"] } -> { field: "message" }
    this.fields = data && typeof data === "object" && !Array.isArray(data) && !data.detail && !data.message
      ? Object.fromEntries(Object.entries(data).map(([k, v]) => [k, [].concat(v).join(" ")])) : {};
  }
}

function messageFrom(data, status) {
  if (!data) return `Request failed (${status}).`;
  if (typeof data === "string") {
    const text = data.trim();
    const debugResponse = /(?:^KeyError at \/|Django Version:|Request Method:|Exception Type:|Traceback \(most recent call last\):)/i.test(text);
    const fallback = status >= 500 ? `Server error (${status}). The API returned an internal error.` : `Request failed (${status}).`;
    return text.startsWith("<") || (status >= 500 && debugResponse)
      ? fallback
      : text;
  }
  if (data.detail) return String(data.detail);
  if (data.message) return String(data.message);
  return Object.entries(data).map(([k, v]) => `${k}: ${[].concat(v).join(" ")}`).join(" · ") || `Request failed (${status}).`;
}

let refreshing = null;
async function refreshAccessToken() {
  const tokens = getTokens();
  if (!tokens?.refresh) return false;
  refreshing ??= fetch(`${API_BASE_URL}${ENDPOINTS.tokenRefresh}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ refresh: tokens.refresh }) })
    .then(async (r) => { if (!r.ok) return false; const d = await r.json(); updateAccessToken({ access: d.access, ...(d.refresh ? { refresh: d.refresh } : {}) }); return true; })
    .catch(() => false)
    .finally(() => { refreshing = null; });
  return refreshing;
}

/**
 * apiRequest(endpoint, { method, body, query, auth, signal })
 *  - JSON in / JSON out (204 -> null, plain text returned as text)
 *  - auth: true  -> sends "Authorization: Bearer <access>"; on 401 refreshes once and retries,
 *                   and if that fails the session is cleared (AuthContext reacts to it).
 *  - Public endpoints never send the token (an expired token would make them 401).
 */
export async function apiRequest(endpoint, { method = "GET", body, query, auth = false, signal, _retried = false } = {}) {
  const params = query ? new URLSearchParams(Object.entries(query).filter(([, v]) => v !== undefined && v !== null && v !== "")).toString() : "";
  const url = `${API_BASE_URL}${endpoint}${params ? `?${params}` : ""}`;
  const headers = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  const tokens = getTokens();
  if (auth && tokens?.access) headers.Authorization = `Bearer ${tokens.access}`;

  let res;
  try { res = await fetch(url, { method, headers, signal, body: body !== undefined ? JSON.stringify(body) : undefined }); }
  catch (e) { if (e?.name === "AbortError") throw e; throw new ApiError("Can't reach the server. Check your connection and try again."); }

  if (res.status === 401 && auth && !_retried && (await refreshAccessToken())) return apiRequest(endpoint, { method, body, query, auth, signal, _retried: true });
  if (res.status === 204) return null;

  const text = await res.text();
  let data = text;
  try { data = text ? JSON.parse(text) : null; } catch { /* not JSON */ }

  if (!res.ok) {
    if (res.status === 401 && auth) clearTokens();
    throw new ApiError(messageFrom(data, res.status), res.status, data);
  }
  return data;
}
