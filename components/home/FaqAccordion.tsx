"use client";

import { useState } from "react";

type FaqItem = { q: string; a: string };

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl flex justify-center` border border-slate-200 bg-white shadow-sm">
      {items.map((it, idx) => {
        const isOpen = open === idx;
        return (
          <div key={it.q} className="p-5">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : idx)}
              className="flex w-full items-start justify-between gap-4 text-left"
              aria-expanded={isOpen}
            >
              <span className="text-sm font-semibold text-slate-900">{it.q}</span>
              <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-300 text-slate-700">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen ? (
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">{it.a}</p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

