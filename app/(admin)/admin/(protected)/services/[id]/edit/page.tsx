import Link from "next/link";
import { notFound } from "next/navigation";
import { unstable_noStore as noStore } from "next/cache";
import AdminShell from "@/components/admin/AdminShell";
import { getServiceByIdSafe } from "@/lib/services";
import { getAllCategoriesSafe } from "@/lib/categories";
import ServiceEditForm from "./serviceEditForm";

export const dynamic = "force-dynamic";

export default async function EditServicePage({ params }: { params: { id: string } }) {
  noStore();
  const [{ service }, { categories }] = await Promise.all([
    getServiceByIdSafe(params.id),
    getAllCategoriesSafe()
  ]);
  if (!service) notFound();

  const serviceCats = categories
    .filter((c) => c.kind === "service" || c.kind === "both")
    .map((c) => c.name);

  return (
    <AdminShell
      title="Edit service"
      subtitle="Update details, image and category."
      actions={
        <Link
          href="/admin/services"
          className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
        >
          Back
        </Link>
      }
    >
      <div className="rounded-3xl border border-slate-200 bg-white/85 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <ServiceEditForm service={service} categories={serviceCats} />
      </div>
    </AdminShell>
  );
}
