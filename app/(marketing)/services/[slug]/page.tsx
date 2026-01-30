import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllServicesSafe, getServiceBySlugSafe } from "@/lib/services";
import ServiceRequestForm from "@/components/ServiceRequestForm";
import { getServerLang } from "@/lib/i18n/server";
import { t } from "@/lib/i18n/shared";
import ServiceCard from "@/components/ServiceCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const { service } = await getServiceBySlugSafe(params.slug);
  if (!service) return { title: "Service" };

  return {
    title: service.name,
    description: service.shortDescription,
    openGraph: {
      title: service.name,
      description: service.shortDescription,
      images: service.imageUrl ? [{ url: service.imageUrl }] : undefined
    }
  };
}

export default async function ServicePage({ params }: { params: { slug: string } }) {
  const lang = getServerLang();
  const tt = (key: Parameters<typeof t>[1]) => t(lang, key);

  const [{ service, error }, { services: allServices }] = await Promise.all([
    getServiceBySlugSafe(params.slug),
    getAllServicesSafe()
  ]);
  if (!service) {
    if (error) {
      return (
        <main className="mx-auto max-w-3xl px-6 py-12">
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-50">{tt("service_failed")}</h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{error}</p>
        </main>
      );
    }
    notFound();
  }

  const sameCategory = allServices
    .filter((s) => s.id !== service.id)
    .filter((s) => (service.category ? s.category === service.category : true));
  const fallback = allServices.filter((s) => s.id !== service.id);
  const similar = (sameCategory.length ? sameCategory : fallback).slice(0, 4);

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="grid gap-8 lg:grid-cols-5">
        <section className="lg:col-span-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">{service.name}</h1>
              {service.category ? (
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-500/15 dark:text-brand-100">
                  {service.category}
                </span>
              ) : null}
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{service.shortDescription}</p>

            {service.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={service.imageUrl}
                alt={service.name}
                className="mt-6 w-full rounded-xl border border-slate-200 object-cover dark:border-slate-800"
              />
            ) : null}

            <p className="mt-6 whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {service.description}
            </p>
          </div>
        </section>

        <aside className="lg:col-span-2">
          <div className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">{tt("service_requestTitle")}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{tt("service_requestDesc")}</p>
            <div className="mt-5">
              <ServiceRequestForm serviceName={service.name} />
            </div>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              {tt("service_formHint")}
            </p>
          </div>
        </aside>
      </div>

      {similar.length ? (
        <section className="mt-12">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">{tt("service_similar")}</h2>
            <a className="text-sm font-medium text-brand-500 hover:text-brand-700" href="/services">
              {tt("home_viewAll")}
            </a>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {similar.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
