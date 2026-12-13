import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Icon from "../../components/icons/Icon";
import Button from "../../components/common/Button";
import Chip from "../../components/common/Chip";
import Avatar from "../../components/common/Avatar";
import PageShell from "../../components/layout/PageShell";
import PageHeader from "../../components/layout/PageHeader";
import Field from "../../components/forms/Field";
import TextInput, { TextArea } from "../../components/forms/TextInput";
import SelectInput from "../../components/forms/SelectInput";
import { Checkbox } from "../../components/forms/Controls";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../hooks/useToast";
import { useReferenceData } from "../../hooks/useReferenceData";
import { LANGUAGES } from "../../constants/languages";

function AccountForm() {
  const { user, updateAccount } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({ email: user.email || "", password: "" });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    const patch = {};
    if (form.email.trim() && form.email.trim() !== user.email) patch.email = form.email.trim();
    if (form.password) patch.password = form.password;
    if (!Object.keys(patch).length) { setErrors({ email: "Change your email or password first" }); return; }
    setSaving(true); setErrors({});
    try { await updateAccount(patch); setForm((f) => ({ ...f, password: "" })); toast("Account updated"); }
    catch (ex) { setErrors(Object.keys(ex.fields || {}).length ? ex.fields : { email: ex.message }); }
    setSaving(false);
  };
  return (
    <form onSubmit={submit} noValidate className="card space-y-4 rounded-[24px] p-5 sm:p-6">
      <h2 className="font-display text-lg font-bold">Account</h2>
      <Field label="Email" error={errors.email}>{(id, bad) => <TextInput id={id} icon="mail" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} invalid={bad} placeholder="you@example.com" />}</Field>
      <Field label="New password" error={errors.password} hint="Leave empty to keep your current password.">{(id, bad) => <TextInput id={id} icon="lock" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} invalid={bad} autoComplete="new-password" />}</Field>
      <Button type="submit" loading={saving}>Update account</Button>
    </form>
  );
}

function TravelerProfileForm() {
  const { user, updateProfile } = useAuth();
  const { countries } = useReferenceData();
  const toast = useToast();
  const p = user.profile || {};
  const [form, setForm] = useState({ profile_image: p.profile_image || "", country: p.country || "", bio: p.bio || "" });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setSaving(true); setErrors({});
    try { await updateProfile({ profile_image: form.profile_image.trim() || null, country: form.country, bio: form.bio }); toast("Profile saved"); }
    catch (ex) { setErrors(Object.keys(ex.fields || {}).length ? ex.fields : { bio: ex.message }); }
    setSaving(false);
  };
  const options = form.country && !countries.some((c) => c.value === form.country) ? [{ value: form.country, label: form.country }, ...countries] : countries;
  return (
    <form onSubmit={submit} noValidate className="card space-y-4 rounded-[24px] p-5 sm:p-6">
      <h2 className="font-display text-lg font-bold">Traveler profile</h2>
      <Field label="Country" error={errors.country}>{(id, bad) => <SelectInput id={id} icon="globe" invalid={bad} value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })}><option value="">Not set</option>{options.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}</SelectInput>}</Field>
      <Field label="Profile image URL" error={errors.profile_image}>{(id, bad) => <TextInput id={id} icon="globe" type="url" placeholder="https://example.com/photo.jpg" value={form.profile_image} onChange={(e) => setForm({ ...form, profile_image: e.target.value })} invalid={bad} />}</Field>
      <Field label="Bio" error={errors.bio}>{(id, bad) => <TextArea id={id} rows={3} placeholder="Tell us about your travel style" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} invalid={bad} />}</Field>
      <Button type="submit" loading={saving}>Save profile</Button>
    </form>
  );
}

function TourGuideProfileForm() {
  const { user, updateProfile } = useAuth();
  const { interests } = useReferenceData();
  const toast = useToast();
  const p = user.profile || {};
  const [form, setForm] = useState({ bio: p.bio || "", phone: p.phone || "", languages: p.languages || [], interests: p.interests || [], preferred_budget: p.preferred_budget ?? "" });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const toggle = (key, value) => setForm((f) => ({ ...f, [key]: f[key].includes(value) ? f[key].filter((v) => v !== value) : [...f[key], value] }));
  const submit = async (e) => {
    e.preventDefault(); setSaving(true); setErrors({});
    const budget = form.preferred_budget === "" ? null : Number(form.preferred_budget);
    if (budget !== null && (!Number.isInteger(budget) || budget < 0)) { setErrors({ preferred_budget: "Enter a whole number, 0 or more" }); setSaving(false); return; }
    try { await updateProfile({ bio: form.bio, phone: form.phone, languages: form.languages, interests: form.interests, preferred_budget: budget }); toast("Profile saved"); }
    catch (ex) { setErrors(Object.keys(ex.fields || {}).length ? ex.fields : { bio: ex.message }); }
    setSaving(false);
  };
  return (
    <form onSubmit={submit} noValidate className="card space-y-5 rounded-[24px] p-5 sm:p-6">
      <h2 className="font-display text-lg font-bold">Tour guide profile</h2>
      <Field label="Bio" error={errors.bio}>{(id, bad) => <TextArea id={id} rows={3} placeholder="Licensed local guide…" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} invalid={bad} />}</Field>
      <div><p className="mb-2 text-[13px] font-bold text-ink">Languages</p>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3">{LANGUAGES.map((l) => <Checkbox key={l.code} label={l.label} checked={form.languages.includes(l.code)} onChange={() => toggle("languages", l.code)} />)}</div>
        {errors.languages && <p className="mt-1 text-xs font-medium text-red-600" role="alert">{errors.languages}</p>}</div>
      <div><p className="mb-2 text-[13px] font-bold text-ink">Interests</p>
        <div className="flex flex-wrap gap-2">{interests.map((i) => <Chip key={i.id} tone={form.interests.includes(i.name) ? "active" : "outline"} onClick={() => toggle("interests", i.name)} aria-pressed={form.interests.includes(i.name)}>{i.label}</Chip>)}</div>
        {errors.interests && <p className="mt-1 text-xs font-medium text-red-600" role="alert">{errors.interests}</p>}</div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Preferred budget (EGP / day)" error={errors.preferred_budget}>{(id, bad) => <TextInput id={id} type="number" min="0" inputMode="numeric" placeholder="100" value={form.preferred_budget} onChange={(e) => setForm({ ...form, preferred_budget: e.target.value })} invalid={bad} />}</Field>
        <Field label="Phone" error={errors.phone}>{(id, bad) => <TextInput id={id} type="tel" placeholder="+201000000000" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} invalid={bad} />}</Field>
      </div>
      <Button type="submit" loading={saving}>Save profile</Button>
    </form>
  );
}

// Settings: account (email/password) + the profile form for the user's role.
export default function SettingsPage() {
  const { user, signOut, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  useEffect(() => { refreshUser().catch(() => {}).finally(() => setReady(true)); }, [refreshUser]); // fresh profile from GET /users/me/
  const guide = user.role === "tour_guide";
  return (
    <PageShell size="narrow">
      <PageHeader title="Settings" subtitle="Manage your account and profile."
        icon={<Avatar name={user.username} size="h-14 w-14 text-xl" />} actions={<Chip tone={guide ? "teal" : "soft"} icon={guide ? "shield" : "user"}>{guide ? "Tour guide" : "Traveler"}</Chip>} />
      <AccountForm />
      {ready ? (guide ? <TourGuideProfileForm key="guide" /> : <TravelerProfileForm key="traveler" />) : <div className="card flex items-center justify-center gap-2 rounded-[24px] p-8 text-muted"><Icon name="refresh" className="h-5 w-5 animate-spin text-indigo" />Loading profile…</div>}
      <Button variant="outline" icon="logout" onClick={() => { signOut(); navigate("/login"); }}>Log out</Button>
    </PageShell>
  );
}
