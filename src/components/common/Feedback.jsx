import Icon from "../icons/Icon";
import Button from "./Button";

export const Spinner = ({ label = "Loading…", className = "py-16" }) => (
  <div className={`flex items-center justify-center gap-2 text-muted ${className}`} role="status"><Icon name="refresh" className="h-5 w-5 animate-spin text-indigo" /> {label}</div>
);

export const EmptyState = ({ icon = "compass", title, text, action }) => (
  <div className="card flex flex-col items-center px-6 py-12 text-center">
    <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-chip text-indigo"><Icon name={icon} className="h-7 w-7" /></span>
    <h3 className="text-xl font-bold">{title}</h3>
    {text && <p className="mt-1 max-w-md text-sm text-muted">{text}</p>}
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export const ErrorState = ({ message, onRetry }) => (
  <div className="card flex flex-col items-center px-6 py-10 text-center" role="alert">
    <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600"><Icon name="alert" className="h-6 w-6" /></span>
    <p className="max-w-md font-semibold text-ink">{message}</p>
    {onRetry && <Button className="mt-4" size="sm" icon="refresh" onClick={onRetry}>Try again</Button>}
  </div>
);

// Notice banner: tone = "info" | "warn"
export const Notice = ({ tone = "info", icon = "info", children, className = "" }) => (
  <div className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${tone === "warn" ? "border-sand/50 bg-sand-soft/60 text-sand-ink" : "border-line bg-white text-body"} ${className}`}>
    <Icon name={icon} className="mt-0.5 h-5 w-5" /><div className="min-w-0">{children}</div>
  </div>
);

// spinner → error (with retry) → empty → content
export function AsyncContent({ loading, error, onRetry, isEmpty = false, empty = null, loadingLabel, children }) {
  if (loading) return <Spinner label={loadingLabel} />;
  if (error) return <ErrorState message={error} onRetry={onRetry} />;
  if (isEmpty) return empty;
  return children;
}
