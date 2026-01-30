import Link from "next/link";
import { getAllCategoriesSafe } from "@/lib/categories";
import { getServerLang } from "@/lib/i18n/server";
import { t } from "@/lib/i18n/shared";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  const lang = getServerLang();
  const tt = (key: Parameters<typeof t>[1]) => t(lang, key);
  const { categories, error } = await getAllCategoriesSafe();

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">{tt("categories_title")}</h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{tt("categories_subtitle")}</p>
        </div>
        <Link className="text-sm font-medium text-brand-500 hover:text-brand-700" href="/products">
          {tt("categories_viewAllProducts")}
        </Link>
      </div>

      {error ? (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-100">
          {tt("categories_error")} {error}
        </div>
      ) : null}

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm sm:col-span-2 lg:col-span-3 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            {tt("categories_empty")}
          </div>
        ) : (
          categories.map((c) => (
            <div
              key={c.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-base font-semibold text-slate-900 dark:text-slate-50">{c.name}</p>
                  {c.description ? <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{c.description}</p> : null}
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-950 dark:text-slate-200">
                  {c.kind}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {c.kind === "service" ? (
                  <Link
                    href={`/services?category=${encodeURIComponent(c.name)}`}
                    className="inline-flex h-10 items-center justify-center rounded-xl bg-brand-500 px-4 text-sm font-medium text-white hover:bg-brand-700"
                  >
                    {tt("categories_viewServices")}
                  </Link>
                ) : c.kind === "both" ? (
                  <>
                    <Link
                      href={`/products?category=${encodeURIComponent(c.name)}`}
                      className="inline-flex h-10 items-center justify-center rounded-xl bg-brand-500 px-4 text-sm font-medium text-white hover:bg-brand-700"
                    >
                      {tt("nav_products")}
                    </Link>
                    <Link
                      href={`/services?category=${encodeURIComponent(c.name)}`}
                      className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
                    >
                      {tt("nav_services")}
                    </Link>
                  </>
                ) : (
                  <Link
                    href={`/products?category=${encodeURIComponent(c.name)}`}
                    className="inline-flex h-10 items-center justify-center rounded-xl bg-brand-500 px-4 text-sm font-medium text-white hover:bg-brand-700"
                  >
                    {tt("categories_viewProducts")}
                  </Link>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  );
}
