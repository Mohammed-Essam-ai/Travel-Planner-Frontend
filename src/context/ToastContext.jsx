import { createContext, useCallback, useMemo, useState } from "react";
import { Toaster } from "../components/common/Toaster";

export const ToastContext = createContext(null);

// toast(message, "success" | "error" | "info") – fire-and-forget notifications.
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const dismiss = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const toast = useCallback((message, type = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-3), { id, message, type }]);
    setTimeout(() => dismiss(id), type === "error" ? 5000 : 3200);
  }, [dismiss]);
  const value = useMemo(() => toast, [toast]);
  return <ToastContext.Provider value={value}>{children}<Toaster toasts={toasts} onDismiss={dismiss} /></ToastContext.Provider>;
}
