"use client";

import { createContext, useContext, useMemo, useRef, useState } from "react";

type ToastVariant = "success" | "error" | "info";
type Toast = {
  id: string;
  title: string;
  message?: string;
  variant: ToastVariant;
};

type ToastInput = Omit<Toast, "id"> & { timeoutMs?: number };

const ToastCtx = createContext<{ push: (t: ToastInput) => void } | null>(null);

function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function useToast() {
  const ctx = useContext(ToastCtx);
  if (!ctx) throw new Error("useToast must be used within ToastProvider.");
  return ctx;
}

export default function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timers = useRef<Record<string, number>>({});

  const api = useMemo(
    () => ({
      push: (input: ToastInput) => {
        const id = uid();
        const toast: Toast = { id, title: input.title, message: input.message, variant: input.variant };
        setToasts((prev) => [toast, ...prev].slice(0, 4));

        const timeout = input.timeoutMs ?? 4000;
        timers.current[id] = window.setTimeout(() => {
          setToasts((prev) => prev.filter((t) => t.id !== id));
          delete timers.current[id];
        }, timeout);
      }
    }),
    []
  );

  return (
    <ToastCtx.Provider value={api}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex justify-center px-4 md:inset-auto md:right-4 md:top-4 md:bottom-auto md:justify-end">
        <div className="grid w-full max-w-md gap-2">
          {toasts.map((t) => (
            <div
              key={t.id}
              className={[
                "pointer-events-auto rounded-2xl border bg-white p-4 shadow-lg dark:bg-slate-900",
                t.variant === "success"
                  ? "border-emerald-200 dark:border-emerald-900/50"
                  : t.variant === "error"
                    ? "border-rose-200 dark:border-rose-900/50"
                    : "border-slate-200 dark:border-slate-800"
              ].join(" ")}
            >
              <p
                className={[
                  "text-sm font-semibold",
                  t.variant === "success"
                    ? "text-emerald-800 dark:text-emerald-200"
                    : t.variant === "error"
                      ? "text-rose-800 dark:text-rose-200"
                      : "text-slate-900 dark:text-slate-50"
                ].join(" ")}
              >
                {t.title}
              </p>
              {t.message ? <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t.message}</p> : null}
            </div>
          ))}
        </div>
      </div>
    </ToastCtx.Provider>
  );
}
