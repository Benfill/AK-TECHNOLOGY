"use client";

import { useState } from "react";
import { useToast } from "@/components/ToastProvider";
import Spinner from "@/components/ui/Spinner";

export default function StatusSelect({
  value,
  options,
  endpoint
}: {
  value: string;
  options: { value: string; label: string }[];
  endpoint: string; // PATCH { status }
}) {
  const [status, setStatus] = useState(value);
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  async function onChange(next: string) {
    setStatus(next);
    setSaving(true);
    try {
      const res = await fetch(endpoint, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ status: next })
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Failed to update status.");
      }
      toast.push({ variant: "success", title: "Updated", message: `Status set to "${next}".` });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to update status.";
      toast.push({ variant: "error", title: "Update failed", message: msg });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="relative inline-flex">
      <select
        value={status}
        disabled={saving}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 rounded-xl border border-slate-300 bg-white px-3 pr-10 text-sm font-semibold text-slate-800 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 disabled:cursor-not-allowed disabled:opacity-70 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {saving ? (
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-300">
          <Spinner />
        </span>
      ) : null}
    </div>
  );
}
