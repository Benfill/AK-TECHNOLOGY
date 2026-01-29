import { notFound } from "next/navigation";
import LeadForm from "@/components/LeadForm";
import { getProductBySlugSafe } from "@/lib/products";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const { product } = await getProductBySlugSafe(params.slug);
  if (!product) return { title: "Product" };

  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: product.imageUrl ? [{ url: product.imageUrl }] : undefined
    }
  };
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const { product, error } = await getProductBySlugSafe(params.slug);
  if (!product) {
    if (error) {
      return (
        <main className="mx-auto max-w-3xl px-6 py-12">
          <h1 className="text-2xl font-semibold text-slate-900">Product failed to load</h1>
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
              <h1 className="text-3xl font-semibold text-slate-900">{product.name}</h1>
              {product.category ? (
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                  {product.category}
                </span>
              ) : null}
            </div>
            <p className="mt-2 text-sm text-slate-600">{product.shortDescription}</p>

            {product.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.imageUrl}
                alt={product.name}
                className="mt-6 w-full rounded-xl border border-slate-200 object-cover"
              />
            ) : null}

            <p className="mt-6 whitespace-pre-line text-sm leading-relaxed text-slate-700">
              {product.description}
            </p>
          </div>
        </section>

        <aside className="lg:col-span-2">
          <div className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Request a quote</h2>
            <p className="mt-1 text-sm text-slate-600">
              We’ll reply quickly with availability and pricing.
            </p>
            <div className="mt-5">
              <LeadForm productId={product.id} />
            </div>
            <p className="mt-4 text-xs text-slate-500">
              This form is ready to integrate with Google Sheets via
              <span className="font-medium"> GOOGLE_SHEETS_WEBHOOK_URL</span>.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
