import { useEffect } from "react";
import Button from "./Button";

// Small modal; full-width bottom sheet on phones, centred card from sm up.
export default function ConfirmDialog({ open, title, text, confirmLabel = "Confirm", danger = false, onConfirm, onCancel }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && onCancel();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onCancel]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center bg-midnight/50 p-0 sm:items-center sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
      <div role="dialog" aria-modal="true" aria-label={title} className="w-full max-w-md rounded-t-[28px] bg-white p-6 shadow-pop sm:rounded-[28px]">
        <h2 className="text-xl font-bold">{title}</h2>
        {text && <p className="mt-2 text-sm text-muted">{text}</p>}
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={onCancel}>Cancel</Button>
          <Button variant={danger ? "danger" : "primary"} className={danger ? "!bg-red-600 !text-white hover:!bg-red-700" : ""} onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </div>
    </div>
  );
}
