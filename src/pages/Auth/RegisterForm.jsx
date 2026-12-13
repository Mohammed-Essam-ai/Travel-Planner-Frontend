import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../../components/common/Button";
import Field from "../../components/forms/Field";
import TextInput from "../../components/forms/TextInput";
import { SegmentedTabs } from "../../components/forms/Controls";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../hooks/useToast";
import { ROLES } from "../../constants/languages";

export default function RegisterForm() {
  const { signUp, loading, error, clearError } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [f, setF] = useState({ username: "", email: "", password: "", role: "traveler" });
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  useEffect(() => clearError, [clearError]);

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (f.username.trim().length < 3) err.username = "At least 3 characters";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) err.email = "Enter a valid email address";
    if (f.password.length < 8) err.password = "At least 8 characters";
    setErrors(err);
    if (Object.keys(err).length) return;
    try { await signUp({ ...f, username: f.username.trim(), email: f.email.trim() }); toast("Account created – let's plan!"); navigate("/", { replace: true }); }
    catch (ex) { setErrors(ex.fields || {}); } // per-field messages from the API; general message comes from AuthContext
  };
  const showGeneral = error && Object.keys(errors).length === 0;

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div>
        <h2 className="font-display text-[34px] font-extrabold leading-tight">Create account</h2>
        <p className="text-[15px] text-muted">It only takes a minute</p>
      </div>
      <Field label="Username" error={errors.username}>{(id, bad) => <TextInput id={id} icon="user" placeholder="sara" value={f.username} onChange={set("username")} invalid={bad} autoComplete="username" />}</Field>
      <Field label="Email" error={errors.email}>{(id, bad) => <TextInput id={id} icon="mail" type="email" placeholder="you@example.com" value={f.email} onChange={set("email")} invalid={bad} autoComplete="email" />}</Field>
      <Field label="Password" error={errors.password}>{(id, bad) => <TextInput id={id} icon="lock" type="password" placeholder="At least 8 characters" value={f.password} onChange={set("password")} invalid={bad} autoComplete="new-password" />}</Field>
      <Field label="I am a" error={errors.role}>
        <SegmentedTabs label="Account type" value={f.role} onChange={(role) => setF((s) => ({ ...s, role }))} options={ROLES.map((r) => ({ value: r.value, label: r.label }))} />
      </Field>
      {showGeneral && <p className="rounded-2xl bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</p>}
      <Button type="submit" size="lg" className="w-full" loading={loading}>{loading ? "Creating account…" : "Create account"}</Button>
      <p className="text-center text-sm text-muted">Already have an account? <Link to="/login" className="font-bold text-indigo underline">Login</Link></p>
    </form>
  );
}
