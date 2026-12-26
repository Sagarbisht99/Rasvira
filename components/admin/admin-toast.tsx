"use client";

import { useEffect, useState } from "react";
import { XIcon } from "./icons";

const EVENT = "rasvira:admin-toast";
type Tone = "success" | "error" | "info";
type Toast = { id: number; message: string; tone: Tone };

let nextId = 1;

export function showAdminToast(message: string, tone: Tone = "error") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<Omit<Toast, "id">>(EVENT, { detail: { message, tone } }),
  );
}

export function AdminToastHost() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const onToast = (event: Event) => {
      const detail = (event as CustomEvent<Omit<Toast, "id">>).detail;
      const id = nextId++;
      setToasts((prev) => [...prev, { ...detail, id }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    };
    window.addEventListener(EVENT, onToast);
    return () => window.removeEventListener(EVENT, onToast);
  }, []);

  if (!toasts.length) return null;

  return (
    <div className="admin-toast-stack" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`admin-toast admin-toast-${toast.tone}`}>
          <span className="admin-toast-dot" aria-hidden="true" />
          <span className="admin-toast-msg">{toast.message}</span>
          <button
            type="button"
            className="admin-toast-close"
            aria-label="Dismiss"
            onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
          >
            <XIcon size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
