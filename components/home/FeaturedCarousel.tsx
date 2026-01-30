"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Product } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { useLang } from "@/components/i18n/useLang";
import { t } from "@/lib/i18n/shared";

export default function FeaturedCarousel({ products }: { products: Product[] }) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);
  const { lang } = useLang();
  const tt = (key: Parameters<typeof t>[1]) => t(lang, key);

  const hasMany = products.length > 3;

  const slides = useMemo(() => products.slice(0, 10), [products]);

  useEffect(() => {
    if (!hasMany) return;
    if (paused) return;
    const el = scrollerRef.current;
    if (!el) return;

    const id = window.setInterval(() => {
      el.scrollBy({ left: 320, behavior: "smooth" });
      // Loop back near start when reaching end
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 20) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      }
    }, 4500);

    return () => window.clearInterval(id);
  }, [hasMany, paused]);

  function scrollBy(dx: number) {
    scrollerRef.current?.scrollBy({ left: dx, behavior: "smooth" });
  }

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white to-transparent dark:from-slate-950" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent dark:from-slate-950" />

      <div className="mb-4 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => scrollBy(-320)}
          className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
        >
          {tt("carousel_prev")}
        </button>
        <button
          type="button"
          onClick={() => scrollBy(320)}
          className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
        >
          {tt("carousel_next")}
        </button>
      </div>

      <div
        ref={scrollerRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {slides.map((p) => (
          <div key={p.id} className="min-w-[280px] snap-start sm:min-w-[320px]">
            <ProductCard product={p} className="h-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
