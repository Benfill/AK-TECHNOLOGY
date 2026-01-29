import Link from "next/link";
import NewProductForm from "./NewProductForm";

export default function NewProductPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">New product</h1>
          <p className="mt-2 text-sm text-slate-600">Keep it shorter and clear.</p>
        </div>
        <Link className="text-sm font-medium text-brand-500 hover:text-brand-700" href="/admin/products">
          ← Back
        </Link>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <NewProductForm />
      </div>
    </div>
  );
}

