import Link from "next/link";
import { getFeaturedProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await getFeaturedProducts(6);

  return (
    <main>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold text-brand-500">AK-TECHNOLOGY</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                IT products that ship fast and work reliably.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                Explore our products and request a quote in seconds.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center rounded-xl bg-brand-500 px-5 py-3 text-sm font-medium text-white hover:bg-brand-700"
                >
                  Browse products
                </Link>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 hover:border-slate-400"
                >
                  Contact
                </a>
              </div>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 p-1">
              <div className="rounded-2xl bg-white/10 p-8 text-white">
                <p className="text-sm/6 text-white/80">Quick summary</p>
                <ul className="mt-4 space-y-3 text-sm">
                  <li className="flex gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-white/90" />
                    Enterprise-grade networking & security products
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-white/90" />
                    Clear product pages with quote requests
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-white/90" />
                    Admin dashboard to manage products
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Products</h2>
            <p className="mt-2 text-sm text-slate-600">
              Short, clear pages — with a lead form on every product.
            </p>
          </div>
          <Link
            href="/products"
            className="text-sm font-medium text-brand-500 hover:text-brand-700"
          >
            View all →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm sm:col-span-2 lg:col-span-3">
              No products yet. Sign in to the admin dashboard to add your first product.
            </div>
          ) : (
            products.map((p) => (
              <Link
                key={p.id}
                href={`/products/${p.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-base font-semibold text-slate-900 group-hover:text-brand-700">
                    {p.name}
                  </h3>
                  <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700">
                    Product
                  </span>
                </div>
                <p className="mt-2 line-clamp-3 text-sm text-slate-600">{p.shortDescription}</p>
                <p className="mt-4 text-sm font-medium text-brand-500 group-hover:text-brand-700">
                  Open →
                </p>
              </Link>
            ))
          )}
        </div>
      </section>

      <section id="contact" className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <h2 className="text-2xl font-semibold text-slate-900">Contact</h2>
          <p className="mt-2 text-sm text-slate-600">
            Prefer email or phone? We’re happy to help.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <a
              className="rounded-2xl border border-slate-200 p-5 hover:border-slate-300"
              href="mailto:contact@aktechnology.ma"
            >
              <p className="text-sm font-semibold text-slate-900">Email</p>
              <p className="mt-1 text-sm text-slate-600">contact@aktechnology.ma</p>
            </a>
            <a
              className="rounded-2xl border border-slate-200 p-5 hover:border-slate-300"
              href="tel:0539997272"
            >
              <p className="text-sm font-semibold text-slate-900">Phone</p>
              <p className="mt-1 text-sm text-slate-600">05 39 99 72 72</p>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
