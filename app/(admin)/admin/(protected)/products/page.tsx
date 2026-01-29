import Link from "next/link";
import { unstable_noStore as noStore } from "next/cache";
import { getAllProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  noStore();
  const products = await getAllProducts();

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Products</h1>
          <p className="mt-2 text-sm text-slate-600">Add products and share their pages.</p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex h-10 items-center justify-center rounded-xl bg-brand-500 px-4 text-sm font-medium text-white hover:bg-brand-700"
        >
          Add product
        </Link>
      </div>

      <div className="mt-6 grid gap-4">
        {products.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm">
            No products yet. Create your first product.
          </div>
        ) : (
          products.map((p) => (
            <div
              key={p.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">{p.name}</p>
                <p className="mt-1 truncate text-sm text-slate-600">{p.shortDescription}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 hover:border-slate-400"
                  href={`/products/${p.slug}`}
                  target="_blank"
                >
                  Open page
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
