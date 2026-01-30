"use client";

import Link from "next/link";
import type { Service } from "@/lib/services";
import { useLang } from "@/components/i18n/useLang";
import { t } from "@/lib/i18n/shared";

export default function ServiceCard({
  service,
  className
}: {
  service: Service;
  className?: string;
}) {
  const { lang } = useLang();
  return (
    <Link
      href={`/services/${service.slug}`}
      className={[
        "group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md",
        className ?? ""
      ].join(" ")}
    >
      {service.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={service.imageUrl}
          alt={service.name}
          className="h-40 w-full border-b border-slate-200 object-cover transition duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
      ) : (
        <div className="h-40 w-full border-b border-slate-200 bg-gradient-to-br from-brand-500/15 to-brand-700/10" />
      )}

      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-base font-semibold text-slate-900 group-hover:text-brand-700">
            {service.name}
          </h3>
          {service.category ? (
            <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700">
              {service.category}
            </span>
          ) : null}
        </div>
        <p className="mt-2 line-clamp-3 text-sm text-slate-600">{service.shortDescription}</p>
        <p className="mt-4 text-sm font-medium text-brand-500 group-hover:text-brand-700">
          {t(lang, "card_open")}
        </p>
      </div>
    </Link>
  );
}
