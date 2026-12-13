import Icon from "../icons/Icon";

const tones = { success: ["bg-indigo", "check"], error: ["bg-red-600", "alert"], info: ["bg-nile", "info"] };

export function Toaster({ toasts, onDismiss }) {
  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-4 z-[100] flex flex-col items-center gap-2 sm:inset-x-auto sm:right-5 sm:items-end" role="status" aria-live="polite">
      {toasts.map((t) => { const [bg, icon] = tones[t.type] || tones.success; return (
        <div key={t.id} className={`pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-white shadow-pop ${bg}`}>
          <Icon name={icon} className="h-5 w-5" /><span className="min-w-0 flex-1">{t.message}</span>
          <button onClick={() => onDismiss(t.id)} aria-label="Dismiss" className="opacity-70 hover:opacity-100"><Icon name="x" className="h-4 w-4" /></button>
        </div>); })}
    </div>
  );
}
