import { createContext, useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import * as authService from "../services/auth/authService";
import * as userService from "../services/users/userService";
import { getTokens, subscribeTokens } from "../services/auth/tokenStorage";

export const AuthContext = createContext(null);

// Session state: the signed-in account (from GET /users/me/), plus loading/error of sign-in/up.
// Tokens stay in tokenStorage (the API client needs them outside React); we subscribe so a silent
// refresh or a forced sign-out (refresh token rejected, other tab) is reflected here instantly.
export function AuthProvider({ children }) {
  const tokens = useSyncExternalStore(subscribeTokens, getTokens);
  const hasToken = Boolean(tokens?.access);
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(() => Boolean(getTokens()?.access)); // restoring a saved session
  const [bootError, setBootError] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const bootstrap = useCallback(async () => {
    setInitializing(true); setBootError("");
    try { setUser(await authService.getMe()); }
    catch (e) { if (e.status === 401) setUser(null); else setBootError(e.message || "Couldn't restore your session."); }
    finally { setInitializing(false); }
  }, []);
  useEffect(() => { if (getTokens()?.access) bootstrap(); else setInitializing(false); }, [bootstrap]);
  useEffect(() => { if (!hasToken) setUser(null); }, [hasToken]); // tokens gone -> signed out

  const run = useCallback(async (action, mapError) => {
    setLoading(true); setError("");
    try { const u = await action(); setUser(u); return u; }
    catch (e) { setError(mapError ? mapError(e) : e.message); throw e; }
    finally { setLoading(false); }
  }, []);

  const signIn = useCallback((creds) => run(() => authService.login(creds), (e) => (e.status === 401 ? "Invalid username or password." : e.message)), [run]);
  const signUp = useCallback((data) => run(() => authService.register(data)), [run]);
  const signOut = useCallback(() => { authService.logout(); setUser(null); setError(""); }, []);
  const clearError = useCallback(() => setError(""), []);
  const refreshUser = useCallback(async () => { const u = await authService.getMe(); setUser(u); return u; }, []);

  const updateAccount = useCallback(async (patch) => {
    const d = await userService.updateAccount(patch);
    if (d?.email) setUser((u) => (u ? { ...u, email: d.email } : u));
    return d;
  }, []);
  // Role-specific profile: traveler or tour_guide endpoint.
  const updateProfile = useCallback(async (patch) => {
    const d = user?.role === "tour_guide" ? await userService.updateTourGuideProfile(patch) : await userService.updateTravelerProfile(patch);
    setUser((u) => (u ? { ...u, profile: d?.profile ?? { ...u.profile, ...patch } } : u));
    return d;
  }, [user?.role]);

  const value = useMemo(() => ({
    user, isAuthenticated: Boolean(user && hasToken), initializing, bootError, retryBootstrap: bootstrap,
    loading, error, signIn, signUp, signOut, clearError, refreshUser, updateAccount, updateProfile,
  }), [user, hasToken, initializing, bootError, bootstrap, loading, error, signIn, signUp, signOut, clearError, refreshUser, updateAccount, updateProfile]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
