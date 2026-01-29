import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlugSafe } from "@/lib/services";
import ServiceRequestForm from "@/components/ServiceRequestForm";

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
  const { service, error } = await getServiceBySlugSafe(params.slug);
  if (!service) {
    if (error) {
      return (
        <main className="mx-auto max-w-3xl px-6 py-12">
          <h1 className="text-2xl font-semibold text-slate-900">Service failed to load</h1>
          <p className="mt-2 text-sm text-slate-600">{error}</p>
        </main>
      );
    }
    notFound();
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="grid gap-8 lg:grid-cols-5">
        <section className="lg:col-span-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h1 className="text-3xl font-semibold text-slate-900">{service.name}</h1>
              {service.category ? (
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                  {service.category}
                </span>
              ) : null}
            </div>
            <p className="mt-2 text-sm text-slate-600">{service.shortDescription}</p>

            {service.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={service.imageUrl}
                alt={service.name}
                className="mt-6 w-full rounded-xl border border-slate-200 object-cover"
              />
            ) : null}

            <p className="mt-6 whitespace-pre-line text-sm leading-relaxed text-slate-700">
              {service.description}
            </p>
          </div>
        </section>

        <aside className="lg:col-span-2">
          <div className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Request this service</h2>
            <p className="mt-1 text-sm text-slate-600">Tell us your scope and we’ll reply quickly.</p>
            <div className="mt-5">
              <ServiceRequestForm serviceName={service.name} />
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Requests are saved to the Google Sheet tab <span className="font-medium">Contacts</span>.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}

