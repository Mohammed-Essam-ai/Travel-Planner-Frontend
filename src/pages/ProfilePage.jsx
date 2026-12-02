import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import Field from "../components/forms/Field";
import { Spinner } from "../components/common/Common";
import { useToast } from "../components/common/Toast";
import { getProfile, updateProfile, updateAccount } from "../services/userService";
import { fieldErrors } from "../services/apiClient";

export default function ProfilePage() {
  const { user, setEmail: setUserEmail, signOut } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [account, setAccount] = useState({ email: user.email || "", password: "" });
  const [profile, setProfile] = useState({ bio: "", phone: "" });
  const [loading, setLoading] = useState(true);
  const [profileNote, setProfileNote] = useState("");
  const [accErr, setAccErr] = useState({});
  const [proErr, setProErr] = useState("");

  useEffect(() => {
    getProfile().then((p) => setProfile({ bio: p?.bio || "", phone: p?.phone || "" }))
      .catch(() => setProfileNote("We couldn't load your profile details yet. You can still fill them in and save."))
      .finally(() => setLoading(false));
  }, []);

  const saveAccount = async (e) => {
    e.preventDefault();
    const err = {}; const body = {};
    if (account.email.trim()) { if (!/^\S+@\S+\.\S+$/.test(account.email)) err.email = "Enter a valid email"; else body.email = account.email.trim(); }
    if (account.password) { if (account.password.length < 8) err.password = "At least 8 characters"; else body.password = account.password; }
    if (!Object.keys(body).length && !Object.keys(err).length) err.email = "Change your email or password first";
    setAccErr(err);
    if (Object.keys(err).length) return;
    try { const d = await updateAccount(body); if (d?.email) setUserEmail(d.email); setAccount((a) => ({ ...a, password: "" })); toast("Account updated"); }
    catch (ex) { const fe = fieldErrors(ex); setAccErr(Object.keys(fe).length ? fe : { email: ex.message }); }
  };
  const saveProfile = async (e) => {
    e.preventDefault(); setProErr("");
    try { await updateProfile({ bio: profile.bio, phone: profile.phone }); toast("Profile saved"); }
    catch (ex) { setProErr(ex.message); toast("Couldn't save profile", "error"); }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <header className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-indigo text-2xl font-bold text-white">{user.username[0].toUpperCase()}</div>
        <div><h1 className="text-3xl font-bold text-brand-ink">Settings</h1><p className="text-slate-500">Signed in as <strong>{user.username}</strong></p></div>
      </header>

      <form onSubmit={saveAccount} noValidate className="space-y-5 rounded-3xl bg-white p-6 shadow-card">
        <h2 className="text-xl font-bold text-brand-deep">Account</h2>
        <Field label="Email" error={accErr.email}><input type="email" className="input" value={account.email} onChange={(e) => setAccount({ ...account, email: e.target.value })} placeholder="you@email.com" /></Field>
        <Field label="New password" error={accErr.password} hint="Leave empty to keep your current password."><input type="password" className="input" value={account.password} onChange={(e) => setAccount({ ...account, password: e.target.value })} autoComplete="new-password" /></Field>
        <button className="btn-primary w-full sm:w-auto">Update account</button>
      </form>

      <form onSubmit={saveProfile} noValidate className="space-y-5 rounded-3xl bg-white p-6 shadow-card">
        <h2 className="text-xl font-bold text-brand-deep">Profile</h2>
        {loading ? <Spinner /> : <>
          {profileNote && <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">{profileNote}</p>}
          <Field label="Bio"><textarea rows={3} className="w-full rounded-2xl bg-brand-pale p-4 outline-none focus:ring-2 focus:ring-brand-blue" value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} placeholder="Tell us about your travel style" /></Field>
          <Field label="Phone"><input type="tel" className="input" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} placeholder="+201001234567" /></Field>
          {proErr && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">{proErr}</p>}
          <button className="btn-primary w-full sm:w-auto">Save profile</button>
        </>}
      </form>

      <button type="button" onClick={() => { signOut(); navigate("/login"); }} className="btn-ghost w-full sm:w-auto"><LogOut size={16} /> Log out</button>
    </div>
  );
}
