import Link from "next/link";
import { unstable_noStore as noStore } from "next/cache";
import { getAllCategoriesSafe } from "@/lib/categories";
import AdminShell from "@/components/admin/AdminShell";
import ConfirmActionForm from "@/components/admin/ConfirmActionForm";
import { deleteCategoryAction } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  noStore();
  const { categories, error } = await getAllCategoriesSafe();

  return (
    <AdminShell
      title="Categories"
      subtitle="Used to filter products and services."
      actions={
        <Link
          href="/admin/categories/new"
          className="inline-flex h-10 items-center justify-center rounded-xl bg-brand-500 px-4 text-sm font-medium text-white hover:bg-brand-700"
        >
          Add category
        </Link>
      }
    >

      {error ? (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Categories failed to load from Google Sheets. {error}
        </div>
      ) : null}

      <div className="mt-6 grid gap-4">
        {categories.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm">
            No categories yet.
          </div>
        ) : (
          categories.map((c) => (
            <div
              key={c.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="truncate text-sm font-semibold text-slate-900">{c.name}</p>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                    {c.kind}
                  </span>
                  <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700">
                    {c.slug}
                  </span>
                </div>
                {c.description ? <p className="mt-1 truncate text-sm text-slate-600">{c.description}</p> : null}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 hover:border-slate-400"
                  href={`/admin/categories/${c.id}/edit`}
                >
                  Edit
                </Link>
                <ConfirmActionForm action={deleteCategoryAction} confirmText="Delete this category?">
                  <input type="hidden" name="id" value={c.id} />
                  <button className="inline-flex h-9 items-center justify-center rounded-xl border border-rose-200 bg-rose-50 px-3 text-sm font-medium text-rose-700 hover:border-rose-300">
                    Delete
                  </button>
                </ConfirmActionForm>
                <Link
                  className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 hover:border-slate-400"
                  href="/categories"
                  target="_blank"
                >
                  View on site
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </AdminShell>
  );
}
