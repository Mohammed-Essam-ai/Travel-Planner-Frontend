import { apiRequest } from "../api/client";
import { ENDPOINTS } from "../../constants/api";
import { setTokens, clearTokens } from "./tokenStorage";

// GET /users/me/ -> { id, username, email, role, profile }
export const getMe = () => apiRequest(ENDPOINTS.me, { auth: true });

// POST /users/token/ -> { refresh, access }  (username + password; email is not accepted)
// The token response has no user, so the account is loaded from /users/me/.
export async function login({ username, password, remember = true }) {
  const tokens = await apiRequest(ENDPOINTS.token, { method: "POST", body: { username, password } });
  setTokens({ access: tokens.access, refresh: tokens.refresh }, remember);
  try { return await getMe(); } catch (e) { clearTokens(); throw e; }
}

// POST /users/register/ -> { message, user:{id,username,email,role}, tokens:{refresh,access} }
export async function register({ username, email, password, role }) {
  const d = await apiRequest(ENDPOINTS.register, { method: "POST", body: { username, email, password, role } });
  setTokens({ access: d.tokens.access, refresh: d.tokens.refresh }, true);
  return { ...d.user, profile: null };
}

export const logout = () => clearTokens();
