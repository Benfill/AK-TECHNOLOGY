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
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-100">
          Categories failed to load from Google Sheets. {error}
        </div>
      ) : null}

      <div className="mt-6 grid gap-4">
        {categories.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            No categories yet.
          </div>
        ) : (
          categories.map((c) => (
            <div
              key={c.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-50">{c.name}</p>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-950 dark:text-slate-200">
                    {c.kind}
                  </span>
                  <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700 dark:bg-brand-500/15 dark:text-brand-100">
                    {c.slug}
                  </span>
                </div>
                {c.description ? (
                  <p className="mt-1 truncate text-sm text-slate-600 dark:text-slate-300">{c.description}</p>
                ) : null}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
                  href={`/admin/categories/${c.id}/edit`}
                >
                  Edit
                </Link>
                <ConfirmActionForm action={deleteCategoryAction} confirmText="Delete this category?">
                  {({ busy }) => (
                    <>
                      <input type="hidden" name="id" value={c.id} />
                      <button
                        disabled={busy}
                        className="inline-flex h-9 items-center justify-center rounded-xl border border-rose-200 bg-rose-50 px-3 text-sm font-medium text-rose-700 hover:border-rose-300 disabled:cursor-not-allowed disabled:opacity-70 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
                      >
                        {busy ? "Deleting…" : "Delete"}
                      </button>
                    </>
                  )}
                </ConfirmActionForm>
                <Link
                  className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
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
