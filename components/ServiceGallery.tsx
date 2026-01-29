"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Service } from "@/lib/services";
import ServiceCard from "@/components/ServiceCard";

function normalizeCategory(c: string) {
  return c.trim();
}

export default function ServiceGallery({
  services,
  categories: categoriesProp
}: {
  services: Service[];
  categories?: string[];
}) {
  const params = useSearchParams();

  const categories = useMemo(() => {
    const fromSheet = (categoriesProp ?? []).map(normalizeCategory);
    const fromServices = services
      .map((s) => s.category)
      .filter((c): c is string => Boolean(c && c.trim().length))
      .map(normalizeCategory);
    return Array.from(new Set([...fromSheet, ...fromServices]));
  }, [categoriesProp, services]);

  const [active, setActive] = useState<string>("All");

  useEffect(() => {
    const q = params.get("category");
    if (!q) return;
    const desired = q.trim();
    if (!desired) return;
    setActive(desired);
  }, [params]);

  const filtered = useMemo(() => {
    if (active === "All") return services;
    return services.filter((s) => normalizeCategory(s.category ?? "") === active);
  }, [active, services]);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActive("All")}
          className={[
            "h-9 rounded-xl border px-3 text-sm font-medium transition",
            active === "All"
              ? "border-brand-500 bg-brand-500 text-white"
              : "border-slate-300 bg-white text-slate-800 hover:border-slate-400"
          ].join(" ")}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            className={[
              "h-9 rounded-xl border px-3 text-sm font-medium transition",
              active === c
                ? "border-brand-500 bg-brand-500 text-white"
                : "border-slate-300 bg-white text-slate-800 hover:border-slate-400"
            ].join(" ")}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm sm:col-span-2 lg:col-span-3">
            No services in this category yet.
          </div>
        ) : (
          filtered.map((s) => <ServiceCard key={s.id} service={s} />)
        )}
      </div>
    </div>
  );
}
