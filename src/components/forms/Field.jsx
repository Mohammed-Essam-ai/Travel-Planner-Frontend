import { useId } from "react";

// Label + control + hint/error. Pass the control as a function to receive the generated id:
//   <Field label="Email" error={e}>{(id) => <TextInput id={id} … />}</Field>
export default function Field({ label, error, hint, children, className = "" }) {
  const id = useId();
  return (
    <div className={className}>
      {label && <label htmlFor={id} className="mb-1.5 block text-[13px] font-bold text-ink">{label}</label>}
      {typeof children === "function" ? children(id, Boolean(error)) : children}
      {hint && !error && <p className="mt-1 text-xs text-muted">{hint}</p>}
      {error && <p className="mt-1 text-xs font-medium text-red-600" role="alert">{error}</p>}
    </div>
  );
}
