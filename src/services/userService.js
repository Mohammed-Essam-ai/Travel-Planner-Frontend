import { request } from "./apiClient";
import { setTokens, clearTokens, getTokens } from "../utils/tokens";
import { read, write } from "../utils/storage";

const USER_KEY = "tripmate:user";
export const getStoredUser = () => (getTokens()?.access ? read(USER_KEY, null) : null);

// POST /users/register/ -> { user:{username,email}, refresh, access }
export async function register({ username, email, password }) {
  const d = await request("/users/register/", { method: "POST", body: { username, email, password } });
  setTokens({ access: d.access, refresh: d.refresh }, true);
  const user = { username: d.user?.username || username, email: d.user?.email || email };
  write(USER_KEY, user);
  return user;
}
// POST /users/token/ -> { refresh, access }  (no user object, so we keep the typed username)
export async function login({ username, password, remember = true }) {
  const d = await request("/users/token/", { method: "POST", body: { username, password } });
  setTokens({ access: d.access, refresh: d.refresh }, remember);
  const prev = read(USER_KEY, null);
  const user = { username, email: prev?.username === username ? prev.email : "" };
  write(USER_KEY, user);
  return user;
}
export const clearStoredUser = () => localStorage.removeItem(USER_KEY);
export const logout = () => { clearTokens(); clearStoredUser(); };

// PUT /users/user/update/ (partial) -> { email }
export async function updateAccount(patch) {
  const d = await request("/users/user/update/", { method: "PUT", body: patch, auth: true });
  if (d?.email) write(USER_KEY, { ...read(USER_KEY, {}), email: d.email });
  return d;
}
// GET/PUT /users/profile/ -> { bio, phone }
export const getProfile = () => request("/users/profile/", { auth: true });
export const updateProfile = (body) => request("/users/profile/", { method: "PUT", body, auth: true });
