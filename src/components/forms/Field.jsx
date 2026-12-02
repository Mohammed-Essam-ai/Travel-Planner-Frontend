export default function Field({ label, error, hint, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-lg font-medium text-brand-navy">{label}</span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
      {error && <span className="mt-1 block text-sm text-red-600" role="alert">{error}</span>}
    </label>
  );
}
