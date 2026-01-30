import { unstable_noStore as noStore } from "next/cache";
import Link from "next/link";
import AdminShell from "@/components/admin/AdminShell";
import { getAllProductsSafe } from "@/lib/products";
import { getAllServicesSafe } from "@/lib/services";
import { getAllCategoriesSafe } from "@/lib/categories";
import SeedButton from "@/components/admin/SeedButton";
import { getAllLeadsSafe } from "@/lib/leads";
import { getAllContactsSafe } from "@/lib/contacts";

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
      className="rounded-3xl border border-slate-200 bg-white/85 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70"
    >
      <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-slate-50">{value}</p>
      <p className="mt-3 text-sm font-medium text-brand-500">Open →</p>
    </Link>
  );
}

export default async function AdminDashboardPage() {
  noStore();
  const [{ products }, { services }, { categories }, { leads }, { contacts }] = await Promise.all([
    getAllProductsSafe(),
    getAllServicesSafe(),
    getAllCategoriesSafe(),
    getAllLeadsSafe(),
    getAllContactsSafe()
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
            className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
          >
            New service
          </Link>
          <SeedButton />
        </>
      }
    >
      <div className="mb-6 rounded-3xl border border-slate-200 bg-white/85 p-5 text-sm text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200">
        <span className="font-semibold">Quick setup:</span> Make sure your Google Sheet has tabs{" "}
        <span className="font-semibold">Products</span>, <span className="font-semibold">Services</span>,{" "}
        <span className="font-semibold">Categories</span>, <span className="font-semibold">Leads</span>,{" "}
        <span className="font-semibold">Contacts</span>.
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Products" value={products.length} href="/admin/products" />
        <StatCard label="Services" value={services.length} href="/admin/services" />
        <StatCard label="Categories" value={categories.length} href="/admin/categories" />
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
        <StatCard label="Leads" value={leads.length} href="/admin/leads" />
        <StatCard label="Contacts" value={contacts.length} href="/admin/contacts" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white/85 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">Recent products</p>
            <Link href="/admin/products" className="text-sm font-semibold text-brand-500 hover:text-brand-700">
              View all
            </Link>
          </div>
          <div className="mt-4 grid gap-3">
            {recentProducts.length === 0 ? (
              <p className="text-sm text-slate-600 dark:text-slate-300">No products yet.</p>
            ) : (
              recentProducts.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/40"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-50">{p.name}</p>
                    <p className="mt-1 truncate text-xs text-slate-600 dark:text-slate-300">{p.shortDescription}</p>
                  </div>
                  <Link
                    href={`/products/${p.slug}`}
                    target="_blank"
                    className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
                  >
                    Open
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white/85 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">Recent services</p>
            <Link href="/admin/services" className="text-sm font-semibold text-brand-500 hover:text-brand-700">
              View all
            </Link>
          </div>
          <div className="mt-4 grid gap-3">
            {recentServices.length === 0 ? (
              <p className="text-sm text-slate-600 dark:text-slate-300">No services yet.</p>
            ) : (
              recentServices.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/40"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-50">{s.name}</p>
                    <p className="mt-1 truncate text-xs text-slate-600 dark:text-slate-300">{s.shortDescription}</p>
                  </div>
                  <Link
                    href={`/services/${s.slug}`}
                    target="_blank"
                    className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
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
