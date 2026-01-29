import { getAllServicesSafe } from "@/lib/services";
import { getAllCategoriesSafe } from "@/lib/categories";
import ServiceGallery from "@/components/ServiceGallery";

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const [{ services, error }, { categories }] = await Promise.all([
    getAllServicesSafe(),
    getAllCategoriesSafe()
  ]);
  const serviceCats = categories
    .filter((c) => c.kind === "service" || c.kind === "both")
    .map((c) => c.name);

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">Services</h1>
        <p className="mt-2 text-sm text-slate-600">Installation, maintenance, and support.</p>
      </div>

      {error ? (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Services failed to load from Google Sheets. {error}
        </div>
      ) : null}

      {services.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm">
          No services yet.
        </div>
      ) : (
        <div className="mt-8">
          <ServiceGallery services={services} categories={serviceCats} />
        </div>
      )}
    </main>
  );
}
