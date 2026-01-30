import { unstable_noStore as noStore } from "next/cache";
import Link from "next/link";
import AdminShell from "@/components/admin/AdminShell";
import { getAllProductsSafe } from "@/lib/products";
import { getAllServicesSafe } from "@/lib/services";
import { getAllCategoriesSafe } from "@/lib/categories";
import SeedButton from "@/components/admin/SeedButton";

export const dynamic = "force-dynamic";

function StatCard({
  label,
  value,
  href
}: {
  label: string;
  value: number;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="rounded-3xl border border-slate-200 bg-white/85 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <p className="text-xs font-semibold text-slate-600">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-slate-900">{value}</p>
      <p className="mt-3 text-sm font-medium text-brand-500">Open →</p>
    </Link>
  );
}

export default async function AdminDashboardPage() {
  noStore();
  const [{ products }, { services }, { categories }] = await Promise.all([
    getAllProductsSafe(),
    getAllServicesSafe(),
    getAllCategoriesSafe()
  ]);

  const recentProducts = products.slice(0, 5);
  const recentServices = services.slice(0, 5);

  return (
    <AdminShell
      title="Dashboard"
      subtitle="Overview of your catalog and quick actions."
      actions={
        <>
          <Link
            href="/admin/products/new"
            className="inline-flex h-10 items-center justify-center rounded-xl bg-brand-500 px-4 text-sm font-medium text-white hover:bg-brand-700"
          >
            New product
          </Link>
          <Link
            href="/admin/services/new"
            className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:border-slate-400"
          >
            New service
          </Link>
          <SeedButton />
        </>
      }
    >
      <div className="mb-6 rounded-3xl border border-slate-200 bg-white/85 p-5 text-sm text-slate-700 shadow-sm">
        <span className="font-semibold">Quick setup:</span> Make sure your Google Sheet has tabs{" "}
        <span className="font-semibold">Products</span>, <span className="font-semibold">Services</span>,{" "}
        <span className="font-semibold">Categories</span>.
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Products" value={products.length} href="/admin/products" />
        <StatCard label="Services" value={services.length} href="/admin/services" />
        <StatCard label="Categories" value={categories.length} href="/admin/categories" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white/85 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-900">Recent products</p>
            <Link href="/admin/products" className="text-sm font-semibold text-brand-500 hover:text-brand-700">
              View all
            </Link>
          </div>
          <div className="mt-4 grid gap-3">
            {recentProducts.length === 0 ? (
              <p className="text-sm text-slate-600">No products yet.</p>
            ) : (
              recentProducts.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">{p.name}</p>
                    <p className="mt-1 truncate text-xs text-slate-600">{p.shortDescription}</p>
                  </div>
                  <Link
                    href={`/products/${p.slug}`}
                    target="_blank"
                    className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 hover:border-slate-400"
                  >
                    Open
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white/85 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-900">Recent services</p>
            <Link href="/admin/services" className="text-sm font-semibold text-brand-500 hover:text-brand-700">
              View all
            </Link>
          </div>
          <div className="mt-4 grid gap-3">
            {recentServices.length === 0 ? (
              <p className="text-sm text-slate-600">No services yet.</p>
            ) : (
              recentServices.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">{s.name}</p>
                    <p className="mt-1 truncate text-xs text-slate-600">{s.shortDescription}</p>
                  </div>
                  <Link
                    href={`/services/${s.slug}`}
                    target="_blank"
                    className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 hover:border-slate-400"
                  >
                    Open
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
