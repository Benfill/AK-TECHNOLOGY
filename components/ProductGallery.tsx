"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Product } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { useLang } from "@/components/i18n/useLang";
import { t } from "@/lib/i18n/shared";

const DEFAULT_CATEGORIES = ["IT Equipment", "Office Furniture", "Security Systems", "Office Supplies"];

function normalizeCategory(c: string) {
  return c.trim();
}

const ALL = "__ALL__";

export default function ProductGallery({
  products,
  categories: categoriesProp
}: {
  products: Product[];
  categories?: string[];
}) {
  const { lang } = useLang();
  const tt = (key: Parameters<typeof t>[1]) => t(lang, key);
  const params = useSearchParams();
  const categories = useMemo(() => {
    const fromSheet = (categoriesProp ?? []).map(normalizeCategory);
    const fromProducts = products
      .map((p) => p.category)
      .filter((c): c is string => Boolean(c && c.trim().length))
      .map(normalizeCategory);

    const unique = Array.from(new Set([...DEFAULT_CATEGORIES, ...fromSheet, ...fromProducts]));
    return unique;
  }, [categoriesProp, products]);

  const [active, setActive] = useState<string>(ALL);

  useEffect(() => {
    const q = params.get("category");
    if (!q) return;
    const desired = q.trim();
    if (!desired) return;
    setActive(desired);
  }, [params]);

  const filtered = useMemo(() => {
    if (active === ALL) return products;
    return products.filter((p) => normalizeCategory(p.category ?? "") === active);
  }, [active, products]);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActive(ALL)}
          className={[
            "h-9 rounded-xl border px-3 text-sm font-medium transition",
            active === ALL
              ? "border-brand-500 bg-brand-500 text-white"
              : "border-slate-300 bg-white text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
          ].join(" ")}
        >
          {tt("gallery_all")}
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
                : "border-slate-300 bg-white text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
            ].join(" ")}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm sm:col-span-2 lg:col-span-3 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            {tt("gallery_noProducts")}
          </div>
        ) : (
          filtered.map((p) => <ProductCard key={p.id} product={p} />)
        )}
      </div>
    </div>
  );
}
