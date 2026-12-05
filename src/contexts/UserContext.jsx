import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import * as userService from "../services/userService";
import { useAuth } from "../hooks/useAuth";

export const UserContext = createContext(null);

// Account + profile data of the signed-in user. The profile (bio/phone) is loaded lazily
// (loadProfile) because the backend may not have a profile row for every account.
export function UserProvider({ children }) {
  const { user, setEmail } = useAuth();
  const username = user?.username ?? null;
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState("");

  useEffect(() => { setProfile(null); setProfileError(""); }, [username]); // new user -> drop old profile

  const loadProfile = useCallback(async () => {
    setProfileLoading(true); setProfileError("");
    try { const p = await userService.getProfile(); setProfile({ bio: p?.bio || "", phone: p?.phone || "" }); }
    catch (e) { setProfileError(e.message || "Couldn't load your profile."); }
    finally { setProfileLoading(false); }
  }, []);

  const saveProfile = useCallback(async ({ bio, phone }) => {
    await userService.updateProfile({ bio, phone });
    setProfile({ bio, phone });
  }, []);

  const updateAccount = useCallback(async (patch) => {
    const d = await userService.updateAccount(patch);
    if (d?.email) setEmail(d.email);
    return d;
  }, [setEmail]);

  const value = useMemo(() => ({
    username, email: user?.email ?? "", initial: (username?.[0] || "T").toUpperCase(),
    profile, profileLoading, profileError, loadProfile, saveProfile, updateAccount,
  }), [username, user?.email, profile, profileLoading, profileError, loadProfile, saveProfile, updateAccount]);
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}
