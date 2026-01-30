import { getAllCategoriesSafe } from "@/lib/categories";
import NewProductForm from "./NewProductForm";
import AdminShell from "@/components/admin/AdminShell";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function NewProductPage() {
  const { categories } = await getAllCategoriesSafe();
  const productCats = categories
    .filter((c) => c.kind === "product" || c.kind === "both")
    .map((c) => c.name);

  return (
    <AdminShell
      title="New product"
      subtitle="Keep it shorter and clear."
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
        <NewProductForm categories={productCats} />
      </div>
    </AdminShell>
  );
}
