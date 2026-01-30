"use client";

import Link from "next/link";
import type { Product } from "@/lib/products";
import { useLang } from "@/components/i18n/useLang";
import { t } from "@/lib/i18n/shared";

function CategoryPill({ category }: { category: string | null }) {
  if (!category) return null;
  return (
    <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700 dark:bg-brand-500/15 dark:text-brand-100">
      {category}
    </span>
  );
}

function StockPill({ quantity }: { quantity: number }) {
  const { lang } = useLang();
  return (
    <span
      className={[
        "rounded-full px-2.5 py-1 text-xs font-semibold",
        quantity <= 0
          ? "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-200"
          : quantity <= 5
            ? "bg-amber-50 text-amber-800 dark:bg-amber-950/35 dark:text-amber-100"
            : "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/35 dark:text-emerald-100"
      ].join(" ")}
    >
      {quantity <= 0 ? t(lang, "stock_outOfStock") : `${t(lang, "stock_inStock")} · ${quantity}`}
    </span>
  );
}

export default function ProductCard({
  product,
  className
}: {
  product: Product;
  className?: string;
}) {
  const { lang } = useLang();
  return (
    <Link
      href={`/products/${product.slug}`}
      className={[
        "group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900",
        className ?? ""
      ].join(" ")}
    >
      {product.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-40 w-full border-b border-slate-200 object-cover transition duration-500 group-hover:scale-[1.03] dark:border-slate-800"
          loading="lazy"
        />
      ) : (
        <div className="h-40 w-full border-b border-slate-200 bg-gradient-to-br from-brand-500/15 to-brand-700/10 dark:border-slate-800" />
      )}

      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-base font-semibold text-slate-900 group-hover:text-brand-700 dark:text-slate-50 dark:group-hover:text-brand-100">
            {product.name}
          </h3>
          <div className="flex flex-col items-end gap-2">
            <CategoryPill category={product.category} />
            <StockPill quantity={product.quantity} />
          </div>
        </div>
        <p className="mt-2 line-clamp-3 text-sm text-slate-600 dark:text-slate-300">{product.shortDescription}</p>
        <p className="mt-4 text-sm font-medium text-brand-500 group-hover:text-brand-700 dark:group-hover:text-brand-100">
          {t(lang, "card_open")}
        </p>
      </div>
    </Link>
  );
}
