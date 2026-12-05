import { createContext, useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import * as userService from "../services/userService";
import { getTokens, subscribeTokens } from "../utils/tokens";

export const AuthContext = createContext(null);

// Session state: who is signed in, their access token, and the loading/error state of sign-in/up.
// Tokens live in the token store (apiClient needs them outside React); we subscribe so the
// context stays in sync with silent refreshes and forced sign-outs.
export function AuthProvider({ children }) {
  const tokens = useSyncExternalStore(subscribeTokens, getTokens);
  const [storedUser, setStoredUser] = useState(() => userService.getStoredUser());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const accessToken = tokens?.access ?? null;
  const user = accessToken ? storedUser : null;

  // Tokens vanished (sign-out, refresh token rejected, other tab) -> forget the cached user too.
  useEffect(() => {
    if (!accessToken && storedUser) { userService.clearStoredUser(); setStoredUser(null); }
  }, [accessToken, storedUser]);

  const run = useCallback(async (action, mapError) => {
    setLoading(true); setError("");
    try { const u = await action(); setStoredUser(u); return u; }
    catch (e) { setError(mapError ? mapError(e) : e.message); throw e; }
    finally { setLoading(false); }
  }, []);

  const signIn = useCallback((creds) => run(() => userService.login(creds), (e) => (e.status === 401 ? "Invalid username or password." : e.message)), [run]);
  const signUp = useCallback((data) => run(() => userService.register(data)), [run]);
  const signOut = useCallback(() => { userService.logout(); setStoredUser(null); setError(""); }, []);
  const setEmail = useCallback((email) => setStoredUser((u) => (u ? { ...u, email } : u)), []);
  const clearError = useCallback(() => setError(""), []);

  const value = useMemo(
    () => ({ user, accessToken, isAuthenticated: Boolean(user), loading, error, signIn, signUp, signOut, setEmail, clearError }),
    [user, accessToken, loading, error, signIn, signUp, signOut, setEmail, clearError]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
