import CategoryForm from "./CategoryForm";
import AdminShell from "@/components/admin/AdminShell";
import Link from "next/link";

export default function NewCategoryPage() {
  return (
    <AdminShell
      title="New category"
      subtitle="Used for product/service filtering."
      actions={
        <Link
          href="/admin/categories"
          className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:border-slate-400"
        >
          Back
        </Link>
      }
    >
      <div className="rounded-3xl border border-slate-200 bg-white/85 p-6 shadow-sm backdrop-blur">
        <CategoryForm />
      </div>
    </AdminShell>
  );
}
