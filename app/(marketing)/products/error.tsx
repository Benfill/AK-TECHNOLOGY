"use client";

import Link from "next/link";
import { useLang } from "@/components/i18n/useLang";
import { t } from "@/lib/i18n/shared";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  const { lang } = useLang();
  const tt = (key: Parameters<typeof t>[1]) => t(lang, key);
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-50">{tt("error_productsTitle")}</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{error.message}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-10 items-center justify-center rounded-xl bg-brand-500 px-4 text-sm font-medium text-white hover:bg-brand-700"
        >
          {tt("error_retry")}
        </button>
        <Link
          href="/"
          className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
        >
          {tt("error_backHome")}
        </Link>
      </div>
    </main>
  );
}
