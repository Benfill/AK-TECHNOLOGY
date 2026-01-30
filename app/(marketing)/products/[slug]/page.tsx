import { notFound } from "next/navigation";
import LeadForm from "@/components/LeadForm";
import { getAllProductsSafe, getProductBySlugSafe } from "@/lib/products";
import type { Metadata } from "next";
import { getServerLang } from "@/lib/i18n/server";
import { t } from "@/lib/i18n/shared";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const { product } = await getProductBySlugSafe(params.slug);
  if (!product) return { title: "Product" };

  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: product.imageUrl ? [{ url: product.imageUrl }] : undefined
    }
  };
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const lang = getServerLang();
  const tt = (key: Parameters<typeof t>[1]) => t(lang, key);

  const [{ product, error }, { products: allProducts }] = await Promise.all([
    getProductBySlugSafe(params.slug),
    getAllProductsSafe()
  ]);
  if (!product) {
    if (error) {
      return (
        <main className="mx-auto max-w-3xl px-6 py-12">
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-50">{tt("product_failed")}</h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{error}</p>
        </main>
      );
    }
    notFound();
  }

  const sameCategory = allProducts
    .filter((p) => p.id !== product.id)
    .filter((p) => (product.category ? p.category === product.category : true));
  const fallback = allProducts.filter((p) => p.id !== product.id);
  const similar = (sameCategory.length ? sameCategory : fallback).slice(0, 4);

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="grid gap-8 lg:grid-cols-5">
        <section className="lg:col-span-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">{product.name}</h1>
              <div className="flex flex-wrap items-center gap-2">
                {product.category ? (
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-500/15 dark:text-brand-100">
                    {product.category}
                  </span>
                ) : null}
                <span
                  className={[
                    "rounded-full px-3 py-1 text-xs font-semibold",
                    product.quantity <= 0
                      ? "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-200"
                      : product.quantity <= 5
                        ? "bg-amber-50 text-amber-800 dark:bg-amber-950/35 dark:text-amber-100"
                        : "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/35 dark:text-emerald-100"
                  ].join(" ")}
                >
                  {product.quantity <= 0 ? tt("stock_outOfStock") : `${tt("stock_inStock")} · ${product.quantity}`}
                </span>
              </div>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{product.shortDescription}</p>

            {product.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.imageUrl}
                alt={product.name}
                className="mt-6 w-full rounded-xl border border-slate-200 object-cover dark:border-slate-800"
              />
            ) : null}

            <p className="mt-6 whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {product.description}
            </p>
          </div>
        </section>

        <aside className="lg:col-span-2">
          <div className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">{tt("product_quoteTitle")}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{tt("product_quoteDesc")}</p>
            <div className="mt-5">
              <LeadForm productId={product.id} />
            </div>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              {tt("product_formHint")}
            </p>
          </div>
        </aside>
      </div>

      {similar.length ? (
        <section className="mt-12">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">{tt("product_similar")}</h2>
            <a className="text-sm font-medium text-brand-500 hover:text-brand-700" href="/products">
              {tt("home_viewAll")}
            </a>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {similar.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
