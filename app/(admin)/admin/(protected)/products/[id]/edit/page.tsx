import Link from "next/link";
import { notFound } from "next/navigation";
import { unstable_noStore as noStore } from "next/cache";
import AdminShell from "@/components/admin/AdminShell";
import { getProductByIdSafe } from "@/lib/products";
import { getAllCategoriesSafe } from "@/lib/categories";
import ProductEditForm from "./productEditForm";

export const dynamic = "force-dynamic";

export default async function EditProductPage({ params }: { params: { id: string } }) {
  noStore();
  const [{ product }, { categories }] = await Promise.all([
    getProductByIdSafe(params.id),
    getAllCategoriesSafe()
  ]);
  if (!product) notFound();

  const productCats = categories
    .filter((c) => c.kind === "product" || c.kind === "both")
    .map((c) => c.name);

  return (
    <AdminShell
      title="Edit product"
      subtitle="Update details, image and category."
      actions={
        <Link
          href="/admin/products"
          className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
        >
          Back
        </Link>
      }
    >
      <div className="rounded-3xl border border-slate-200 bg-white/85 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <ProductEditForm product={product} categories={productCats} />
      </div>
    </AdminShell>
  );
}
