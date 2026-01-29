import { getAllProductsSafe } from "@/lib/products";
import { getAllCategoriesSafe } from "@/lib/categories";
import ProductGallery from "@/components/ProductGallery";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const [{ products, error }, { categories }] = await Promise.all([
    getAllProductsSafe(),
    getAllCategoriesSafe()
  ]);
  const productCats = categories
    .filter((c) => c.kind === "product" || c.kind === "both")
    .map((c) => c.name);

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Products</h1>
          <p className="mt-2 text-sm text-slate-600">Short, clear product pages.</p>
        </div>
      </div>

      {error ? (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Products failed to load from Google Sheets. {error}
        </div>
      ) : null}

      {products.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm">
          No products yet. Add products from the admin dashboard.
        </div>
      ) : (
        <div className="mt-8">
          <ProductGallery products={products} categories={productCats} />
        </div>
      )}
    </main>
  );
}
