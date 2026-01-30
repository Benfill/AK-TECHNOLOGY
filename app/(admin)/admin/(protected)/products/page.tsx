import Link from "next/link";
import { unstable_noStore as noStore } from "next/cache";
import { getAllProductsSafe } from "@/lib/products";
import AdminShell from "@/components/admin/AdminShell";
import ConfirmActionForm from "@/components/admin/ConfirmActionForm";
import { deleteProductAction } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  noStore();
  const { products, error } = await getAllProductsSafe();

  return (
    <AdminShell
      title="Products"
      subtitle="Add products and share their pages."
      actions={
        <Link
          href="/admin/products/new"
          className="inline-flex h-10 items-center justify-center rounded-xl bg-brand-500 px-4 text-sm font-medium text-white hover:bg-brand-700"
        >
          Add product
        </Link>
      }
    >
      {error ? (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-100">
          Products failed to load from Google Sheets. {error}
        </div>
      ) : null}

      <div className="mt-6 grid gap-4">
        {products.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            No products yet. Create your first product.
          </div>
        ) : (
          products.map((p) => (
            <div
              key={p.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-50">{p.name}</p>
                  {p.category ? (
                    <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700 dark:bg-brand-500/15 dark:text-brand-100">
                      {p.category}
                    </span>
                  ) : null}
                  <span
                    className={[
                      "rounded-full px-2 py-0.5 text-xs font-semibold",
                      p.quantity <= 0
                        ? "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-200"
                        : p.quantity <= 5
                          ? "bg-amber-50 text-amber-800 dark:bg-amber-950/35 dark:text-amber-100"
                          : "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/35 dark:text-emerald-100"
                    ].join(" ")}
                  >
                    Stock: {p.quantity}
                  </span>
                </div>
                <p className="mt-1 truncate text-sm text-slate-600 dark:text-slate-300">{p.shortDescription}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
                  href={`/products/${p.slug}`}
                  target="_blank"
                >
                  Open page
                </Link>
                <Link
                  className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
                  href={`/admin/products/${p.id}/edit`}
                >
                  Edit
                </Link>
                <ConfirmActionForm action={deleteProductAction} confirmText="Delete this product?">
                  {({ busy }) => (
                    <>
                      <input type="hidden" name="id" value={p.id} />
                      <button
                        disabled={busy}
                        className="inline-flex h-9 items-center justify-center rounded-xl border border-rose-200 bg-rose-50 px-3 text-sm font-medium text-rose-700 hover:border-rose-300 disabled:cursor-not-allowed disabled:opacity-70 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
                      >
                        {busy ? "Deleting…" : "Delete"}
                      </button>
                    </>
                  )}
                </ConfirmActionForm>
              </div>
            </div>
          ))
        )}
      </div>
    </AdminShell>
  );
}
