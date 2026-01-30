import { getAllServicesSafe } from "@/lib/services";
import { getAllCategoriesSafe } from "@/lib/categories";
import ServiceGallery from "@/components/ServiceGallery";
import { getServerLang } from "@/lib/i18n/server";
import { t } from "@/lib/i18n/shared";

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const lang = getServerLang();
  const tt = (key: Parameters<typeof t>[1]) => t(lang, key);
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
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">{tt("services_title")}</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{tt("services_subtitle")}</p>
      </div>

      {error ? (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-100">
          {tt("services_error")} {error}
        </div>
      ) : null}

      {services.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          {tt("services_empty")}
        </div>
      ) : (
        <div className="mt-8">
          <ServiceGallery services={services} categories={serviceCats} />
        </div>
      )}
    </main>
  );
}
