import { createContext, useContext, useEffect, useState } from "react";
import * as userService from "../services/userService";
import { UNAUTHORIZED_EVENT } from "../services/apiClient";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => userService.getStoredUser());

  // apiClient fires this when a request is 401 and the refresh token no longer works.
  useEffect(() => {
    const onExpire = () => { localStorage.removeItem("tripmate:user"); setUser(null); };
    window.addEventListener(UNAUTHORIZED_EVENT, onExpire);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, onExpire);
  }, []);

  const signIn = async (creds) => setUser(await userService.login(creds));
  const signUp = async (data) => setUser(await userService.register(data));
  const signOut = () => { userService.logout(); setUser(null); };
  const setEmail = (email) => setUser((u) => ({ ...u, email }));
  return <AuthContext.Provider value={{ user, signIn, signUp, signOut, setEmail }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
