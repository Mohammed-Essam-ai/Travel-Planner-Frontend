import { CheckCircle2, AlertCircle, Info } from "lucide-react";

const icons = { success: CheckCircle2, error: AlertCircle, info: Info };
const tones = { success: "bg-brand-indigo", error: "bg-red-600", info: "bg-brand-blue" };

export default function ToastViewport({ toasts }) {
  return (
    <div className="fixed bottom-4 left-1/2 z-[100] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 flex-col gap-2 sm:left-auto sm:right-4 sm:translate-x-0" role="status" aria-live="polite">
      {toasts.map((t) => { const Icon = icons[t.type] || Info; return (
        <div key={t.id} className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white shadow-soft ${tones[t.type] || tones.success}`}><Icon size={18} /> {t.message}</div>
      ); })}
    </div>
  );
}
