"use client";

import { useState } from "react";
import { useToast } from "@/components/ToastProvider";

type LeadFormProps = {
  productId: string;
};

export default function LeadForm({ productId }: LeadFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const toast = useToast();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError(null);

    const form = new FormData(e.currentTarget);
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
      toast.push({ variant: "success", title: "Request sent", message: "We’ll reply soon." });
      (e.currentTarget as HTMLFormElement).reset();
    } catch (err) {
      setStatus("error");
      const msg = err instanceof Error ? err.message : "Failed to submit.";
      setError(msg);
      toast.push({ variant: "error", title: "Request failed", message: msg });
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid gap-3">
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
          />
        </div>
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="grid gap-1">
            <label className="text-xs font-medium text-slate-700" htmlFor="phone">
              Phone (optional)
            </label>
            <input
              id="phone"
              name="phone"
              className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
            />
          </div>
          <div className="grid gap-1">
            <label className="text-xs font-medium text-slate-700" htmlFor="company">
              Company (optional)
            </label>
            <input
              id="company"
              name="company"
              className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
            />
          </div>
        </div>
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700" htmlFor="message">
            Message (optional)
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
            placeholder="What do you need? Quantities, model, delivery city…"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-brand-500 px-4 text-sm font-medium text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "sending" ? "Sending…" : "Send"}
      </button>

      {status === "sent" ? (
        <p className="text-sm font-medium text-emerald-700">Thanks — we received your request.</p>
      ) : null}
      {status === "error" ? (
        <p className="text-sm font-medium text-red-700">{error ?? "Failed to submit."}</p>
      ) : null}
    </form>
  );
}
