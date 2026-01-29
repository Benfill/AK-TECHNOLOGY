import Image from "next/image";
import Link from "next/link";
import MobileNav from "@/components/MobileNav";
import { getAllCategoriesSafe } from "@/lib/categories";
import { isAdmin } from "@/lib/auth";

const NAV = [
  { href: "/#about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" }
] as const;

export default async function SiteHeader() {
  const { categories } = await getAllCategoriesSafe();
  const productCats = categories.filter((c) => c.kind === "product" || c.kind === "both");
  const serviceCats = categories.filter((c) => c.kind === "service" || c.kind === "both");
  const admin = await isAdmin();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="border-b border-slate-100">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-6 py-2 text-xs text-slate-600">
          <div className="flex flex-wrap items-center gap-4">
            <a className="hover:text-slate-900" href="mailto:contact@aktechnology.ma">
              contact@aktechnology.ma
            </a>
            <a className="hover:text-slate-900" href="tel:0539997272">
              05 39 99 72 72
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a
              className="hover:text-slate-900"
              href="https://www.facebook.com/AKTECHNOLOGYTETOUAN/"
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>
            <a
              className="hover:text-slate-900"
              href="https://www.instagram.com/aktechnologytetouan/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a
              className="hover:text-slate-900"
              href="https://ma.linkedin.com/company/ak-technology-morroco"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.png" alt="AK-TECHNOLOGY" width={140} height={48} priority />
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-medium md:flex">
          {NAV.map((it) => (
            <Link key={it.href} className="text-slate-700 hover:text-brand-700" href={it.href}>
              {it.label}
            </Link>
          ))}
          <div className="relative">
            <details className="group">
              <summary className="list-none cursor-pointer text-slate-700 hover:text-brand-700">
                Categories
              </summary>
              <div className="absolute left-0 top-10 z-50 w-[360px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
                <div className="grid gap-1 p-3">
                  <p className="px-2 py-1 text-xs font-semibold text-slate-500">Products</p>
                  <Link
                    className="rounded-xl px-3 py-2 text-sm text-slate-800 hover:bg-slate-50"
                    href="/products"
                  >
                    All products
                  </Link>
                  {productCats.length ? (
                    productCats.map((c) => (
                      <Link
                        key={c.id}
                        className="rounded-xl px-3 py-2 text-sm text-slate-800 hover:bg-slate-50"
                        href={`/products?category=${encodeURIComponent(c.name)}`}
                      >
                        {c.name}
                      </Link>
                    ))
                  ) : (
                    <p className="px-3 py-2 text-sm text-slate-500">No product categories yet.</p>
                  )}
                </div>
                <div className="border-t border-slate-200" />
                <div className="grid gap-1 p-3">
                  <p className="px-2 py-1 text-xs font-semibold text-slate-500">Services</p>
                  <Link
                    className="rounded-xl px-3 py-2 text-sm text-slate-800 hover:bg-slate-50"
                    href="/services"
                  >
                    All services
                  </Link>
                  {serviceCats.length ? (
                    serviceCats.map((c) => (
                      <Link
                        key={c.id}
                        className="rounded-xl px-3 py-2 text-sm text-slate-800 hover:bg-slate-50"
                        href={`/services?category=${encodeURIComponent(c.name)}`}
                      >
                        {c.name}
                      </Link>
                    ))
                  ) : (
                    <p className="px-3 py-2 text-sm text-slate-500">No service categories yet.</p>
                  )}
                </div>
              </div>
            </details>
          </div>
          {admin ? (
            <Link className="text-slate-700 hover:text-brand-700" href="/admin/dashboard">
              Dashboard
            </Link>
          ) : (
            <Link className="text-slate-700 hover:text-brand-700" href="/auth/login">
              Login
            </Link>
          )}
        </nav>
        <MobileNav
          items={[
            ...NAV,
            { href: "/categories", label: "Categories" },
            admin ? { href: "/admin/dashboard", label: "Dashboard" } : { href: "/auth/login", label: "Login" }
          ]}
        />
      </div>
    </header>
  );
}
