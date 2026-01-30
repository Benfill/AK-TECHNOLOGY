"use client";

import { useLang } from "@/components/i18n/useLang";

export default function LanguageToggle({ size = "sm" }: { size?: "sm" | "md" }) {
  const { lang, setLang } = useLang();
  const buttonCls =
    size === "md" ? "h-9 px-3 text-xs" : "h-8 px-3 text-[11px]";

  return (
    <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-white/80 p-1 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-950/70">
      <button
        type="button"
        onClick={() => setLang("fr")}
        className={[
          "inline-flex items-center justify-center rounded-full font-semibold transition",
          buttonCls,
          lang === "fr"
            ? "bg-brand-500 text-white"
            : "text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900/60"
        ].join(" ")}
        aria-pressed={lang === "fr"}
      >
        FR
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        className={[
          "inline-flex items-center justify-center rounded-full font-semibold transition",
          buttonCls,
          lang === "en"
            ? "bg-brand-500 text-white"
            : "text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900/60"
        ].join(" ")}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
    </div>
  );
}

