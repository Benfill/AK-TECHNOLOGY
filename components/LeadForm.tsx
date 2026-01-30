"use client";

import { useState } from "react";
import { useToast } from "@/components/ToastProvider";
import InlineAlert from "@/components/ui/InlineAlert";
import { useLang } from "@/components/i18n/useLang";
import { t } from "@/lib/i18n/shared";

type LeadFormProps = {
  productId: string;
};

export default function LeadForm({ productId }: LeadFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const toast = useToast();
  const { lang } = useLang();
  const tt = (key: Parameters<typeof t>[1]) => t(lang, key);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError(null);

    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const payload = {
      productId,
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      phone: String(form.get("phone") ?? ""),
      company: String(form.get("company") ?? ""),
      message: String(form.get("message") ?? "")
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Failed to submit.");
      }

      setStatus("sent");
      toast.push({ variant: "success", title: tt("form_sentTitle"), message: tt("form_sentDesc") });
      formEl.reset();
    } catch (err) {
      setStatus("error");
      const msg = err instanceof Error ? err.message : "Failed to submit.";
      setError(msg);
      toast.push({ variant: "error", title: tt("form_failedTitle"), message: msg });
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid gap-3">
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="name">
            {tt("form_name")}
          </label>
          <input
            id="name"
            name="name"
            required
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="email">
            {tt("form_email")}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="grid gap-1">
            <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="phone">
              {tt("form_phoneOptional")}
            </label>
            <input
              id="phone"
              name="phone"
              className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
          </div>
          <div className="grid gap-1">
            <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="company">
              {tt("form_companyOptional")}
            </label>
            <input
              id="company"
              name="company"
              className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
          </div>
        </div>
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="message">
            {tt("form_messageOptional")}
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
            placeholder="What do you need? Quantities, model, delivery city…"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-brand-500 px-4 text-sm font-medium text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "sending" ? tt("form_sending") : tt("form_send")}
      </button>

      {status === "sent" ? (
        <InlineAlert variant="success" title={tt("form_sentTitle")} message={tt("form_sentDesc")} />
      ) : null}
      {status === "error" ? (
        <InlineAlert
          variant="error"
          title={tt("form_failedTitle")}
          message={error ?? tt("form_failedDesc")}
        />
      ) : null}
    </form>
  );
}
