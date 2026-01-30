import Link from "next/link";
import { notFound } from "next/navigation";
import { unstable_noStore as noStore } from "next/cache";
import AdminShell from "@/components/admin/AdminShell";
import { getCategoryByIdSafe } from "@/lib/categories";
import CategoryEditForm from "./categoryEditForm";

export const dynamic = "force-dynamic";

export default async function EditCategoryPage({ params }: { params: { id: string } }) {
  noStore();
  const { category } = await getCategoryByIdSafe(params.id);
  if (!category) notFound();

  return (
    <AdminShell
      title="Edit category"
      subtitle="Update name, type and description."
      actions={
        <Link
          href="/admin/categories"
          className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
        >
          Back
        </Link>
      }
    >
      <div className="rounded-3xl border border-slate-200 bg-white/85 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <CategoryEditForm category={category} />
      </div>
    </AdminShell>
  );
}
