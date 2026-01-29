import Link from "next/link";
import { getAllProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const products = await getAllProducts();

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Products</h1>
          <p className="mt-2 text-sm text-slate-600">Short, clear product pages.</p>
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm sm:col-span-2 lg:col-span-3">
            No products yet. Add products from the admin dashboard.
          </div>
        ) : (
          products.map((p) => (
            <Link
              key={p.id}
              href={`/products/${p.slug}`}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-base font-semibold text-slate-900 group-hover:text-brand-700">
                  {p.name}
                </h2>
                <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700">
                  Product
                </span>
              </div>
              <p className="mt-2 line-clamp-3 text-sm text-slate-600">{p.shortDescription}</p>
              <p className="mt-4 text-sm font-medium text-brand-500 group-hover:text-brand-700">
                Open →
              </p>
            </Link>
          ))
        )}
      </div>
    </main>
  );
}
