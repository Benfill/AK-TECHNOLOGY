"use client";

import { useEffect, useMemo, useState } from "react";

type ThemePref = "system" | "light" | "dark";

function safeGetTheme(): ThemePref {
  if (typeof window === "undefined") return "system";
  const api = (window as unknown as { __akTheme?: { get?: () => ThemePref } }).__akTheme;
  if (api?.get) return api.get();
  return "system";
}

function safeSetTheme(next: ThemePref) {
  if (typeof window === "undefined") return;
  const api = (window as unknown as { __akTheme?: { set?: (t: ThemePref) => void } }).__akTheme;
  api?.set?.(next);
}

export default function ThemeToggle({ className }: { className?: string }) {
  const [pref, setPref] = useState<ThemePref>("system");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setPref(safeGetTheme());
    setMounted(true);

    function onStorage(e: StorageEvent) {
      if (e.key !== "ak_theme") return;
      setPref(safeGetTheme());
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const isDark = useMemo(() => {
    if (!mounted) return false;
    if (pref === "dark") return true;
    if (pref === "light") return false;
    return document.documentElement.classList.contains("dark");
  }, [mounted, pref]);

  function toggle() {
    const next: ThemePref = isDark ? "light" : "dark";
    setPref(next);
    safeSetTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={[
        "relative inline-flex h-9 w-[60px] items-center rounded-full border border-slate-200 bg-white/80 p-1 shadow-sm backdrop-blur transition hover:border-slate-300 focus:outline-none focus:ring-4 focus:ring-brand-500/15 dark:border-slate-800 dark:bg-slate-950/70 dark:hover:border-slate-700",
        className ?? ""
      ].join(" ")}
    >
      <span
        className={[
          "absolute left-2 text-[11px] font-semibold transition",
          isDark ? "text-slate-400" : "text-slate-700"
        ].join(" ")}
        aria-hidden="true"
      >
        ☀︎
      </span>
      <span
        className={[
          "absolute right-2 text-[11px] font-semibold transition",
          isDark ? "text-slate-200" : "text-slate-400"
        ].join(" ")}
        aria-hidden="true"
      >
        ☾
      </span>

      <span
        className={[
          "h-7 w-7 rounded-full bg-slate-900 shadow-sm transition-transform dark:bg-white",
          isDark ? "translate-x-[28px]" : "translate-x-0"
        ].join(" ")}
        aria-hidden="true"
      />
    </button>
  );
}

