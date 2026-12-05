import { createContext, useCallback, useState } from "react";
import ToastViewport from "../components/common/ToastViewport";

export const ToastContext = createContext(null);

// Global, fire-and-forget notifications: toast(message, "success" | "error" | "info").
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const toast = useCallback((message, type = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
  }, []);
  return <ToastContext.Provider value={toast}>{children}<ToastViewport toasts={toasts} /></ToastContext.Provider>;
}
