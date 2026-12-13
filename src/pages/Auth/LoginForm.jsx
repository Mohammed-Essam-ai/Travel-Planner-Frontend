import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../../components/common/Button";
import Field from "../../components/forms/Field";
import TextInput from "../../components/forms/TextInput";
import { Checkbox } from "../../components/forms/Controls";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../hooks/useToast";

export default function LoginForm() {
  const { signIn, loading, error, clearError } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const loc = useLocation();
  const [form, setForm] = useState({ username: "", password: "", remember: true });
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
  useEffect(() => clearError, [clearError]);

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.username.trim()) err.username = "Enter your username";
    if (!form.password) err.password = "Enter your password";
    setErrors(err);
    if (Object.keys(err).length) return;
    try { await signIn({ ...form, username: form.username.trim() }); toast("Welcome back!"); navigate(loc.state?.from || "/", { replace: true }); }
    catch { /* the message is exposed by AuthContext as `error` */ }
  };
  const unavailable = (what) => toast(`${what} isn't available yet – the API has no endpoint for it.`, "info");

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div>
        <h2 className="font-display text-[34px] font-extrabold leading-tight">Welcome back</h2>
        <p className="text-[15px] text-muted">Log in to continue planning</p>
      </div>
      <Field label="Username" error={errors.username}>{(id, bad) => <TextInput id={id} icon="user" placeholder="your username" value={form.username} onChange={set("username")} invalid={bad} autoComplete="username" />}</Field>
      <Field label="Password" error={errors.password}>{(id, bad) => <TextInput id={id} icon="lock" type="password" placeholder="Enter your password" value={form.password} onChange={set("password")} invalid={bad} autoComplete="current-password" />}</Field>
      <div className="flex items-center justify-between gap-3">
        <Checkbox checked={form.remember} onChange={set("remember")} label="Remember me" />
        <button type="button" onClick={() => unavailable("Password reset")} className="text-sm font-bold text-[#2a3fa8] hover:underline">Forgot password?</button>
      </div>
      {error && <p className="rounded-2xl bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</p>}
      <Button type="submit" size="lg" className="w-full" loading={loading}>{loading ? "Signing in…" : "Login"}</Button>
      <div className="flex items-center gap-3 text-xs text-muted"><span className="h-px flex-1 bg-line" />or continue with<span className="h-px flex-1 bg-line" /></div>
      <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" onClick={() => unavailable("Google sign-in")}>Google</Button>
        <Button variant="outline" onClick={() => unavailable("Apple sign-in")}>Apple</Button>
      </div>
      <p className="text-center text-sm text-muted">New to TripMate? <Link to="/register" className="font-bold text-indigo underline">Create account</Link></p>
    </form>
  );
}
