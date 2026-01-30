"use client";

import { useState } from "react";
import { useToast } from "@/components/ToastProvider";

type SeedResponse =
  | {
      created: { categories: number; products: number; services: number };
      skipped: { categories: number; products: number; services: number };
    }
  | { error: string };

export default function SeedButton() {
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  async function onClick() {
    const ok = window.confirm(
      "Seed demo data to Google Sheets?\n\nThis will ADD missing categories/products/services (it won’t delete existing rows)."
    );
    if (!ok) return;

    setLoading(true);
    try {
      const res = await fetch("/api/admin/seed", { method: "POST" });
      const data = (await res.json().catch(() => null)) as SeedResponse | null;
      if (!res.ok) throw new Error((data as { error?: string } | null)?.error ?? "Seeding failed.");

      const d = data as Exclude<SeedResponse, { error: string }>;
      toast.push({
        variant: "success",
        title: "Seed complete",
        message: `Created: ${d.created.categories} categories, ${d.created.products} products, ${d.created.services} services.`
      });

      window.location.reload();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Seeding failed.";
      toast.push({ variant: "error", title: "Seed failed", message: msg });
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:border-slate-400 disabled:cursor-not-allowed disabled:opacity-70 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
    >
      {loading ? "Seeding…" : "Seed demo data"}
    </button>
  );
}
