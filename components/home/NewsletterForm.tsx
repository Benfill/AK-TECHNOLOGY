"use client";

import { useState } from "react";
import { useLang } from "@/components/i18n/useLang";
import { t } from "@/lib/i18n/shared";

export default function NewsletterForm() {
  const [sent, setSent] = useState(false);
  const { lang } = useLang();
  const tt = (key: Parameters<typeof t>[1]) => t(lang, key);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
      <input
        name="email"
        type="email"
        required
        placeholder={tt("newsletter_placeholder")}
        className="h-11 flex-1 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
      />
      <button
        type="submit"
        className="inline-flex h-11 items-center justify-center rounded-xl bg-brand-500 px-5 text-sm font-medium text-white hover:bg-brand-700"
      >
        {tt("newsletter_subscribe")}
      </button>
      {sent ? <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">{tt("newsletter_subscribed")}</p> : null}
    </form>
  );
}
