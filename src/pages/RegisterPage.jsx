import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Field from "../components/forms/Field";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../components/common/Toast";
import { fieldErrors } from "../services/apiClient";

export default function RegisterPage() {
  const { signUp } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [f, setF] = useState({ username: "", email: "", password: "", confirm: "", agree: false });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (f.username.trim().length < 3) err.username = "At least 3 characters";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) err.email = "Enter a valid email address";
    if (f.password.length < 8) err.password = "At least 8 characters";
    if (f.confirm !== f.password) err.confirm = "Passwords do not match";
    if (!f.agree) err.agree = "Please accept the terms";
    setErrors(err);
    if (Object.keys(err).length) return;
    setLoading(true);
    try { await signUp({ username: f.username.trim(), email: f.email.trim(), password: f.password }); toast("Account created. Let's plan!"); navigate("/", { replace: true }); }
    catch (ex) { const fe = fieldErrors(ex); setErrors(Object.keys(fe).length ? fe : { form: ex.message }); }
    setLoading(false);
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className="text-center">
        <h2 className="text-4xl font-extrabold text-brand-navy">Create account</h2>
        <p className="mt-1 text-brand-navy">It only takes a minute</p>
      </div>
      <Field label="Username" error={errors.username}><input className="input" placeholder="sara" value={f.username} onChange={set("username")} autoComplete="username" /></Field>
      <Field label="Email" error={errors.email}><input type="email" className="input" placeholder="you@email.com" value={f.email} onChange={set("email")} autoComplete="email" /></Field>
      <Field label="Password" error={errors.password}><input type="password" className="input" placeholder="at least 8 characters" value={f.password} onChange={set("password")} autoComplete="new-password" /></Field>
      <Field label="Confirm" error={errors.confirm}><input type="password" className="input" placeholder="repeat password" value={f.confirm} onChange={set("confirm")} autoComplete="new-password" /></Field>
      <div>
        <label className="flex items-center gap-3"><input type="checkbox" checked={f.agree} onChange={set("agree")} className="h-5 w-5" /> I agree to the Terms and privacy policy</label>
        {errors.agree && <span className="text-sm text-red-600" role="alert">{errors.agree}</span>}
      </div>
      {errors.form && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">{errors.form}</p>}
      <button disabled={loading} className="btn-primary w-full !rounded-full !py-4 text-lg">{loading ? "Creating…" : "Create account"}</button>
      <p className="text-center">Already have an account? <Link to="/login" className="text-brand-blue underline">Login</Link></p>
    </form>
  );
}
