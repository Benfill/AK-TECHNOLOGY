import Image from "next/image";
import Link from "next/link";
import { logoutAction } from "@/app/(admin)/admin/(protected)/actions";
import AdminSidebar from "@/components/admin/AdminSidebar";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageToggle from "@/components/LanguageToggle";

const NAV = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/leads", label: "Leads" },
  { href: "/admin/contacts", label: "Contacts" },
  { href: "/admin/users", label: "Users" }
] as const;

export default function AdminShell({
  title,
  subtitle,
  children,
  actions
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[radial-gradient(1200px_600px_at_20%_0%,rgba(28,118,186,0.10),transparent_60%),radial-gradient(900px_500px_at_90%_10%,rgba(14,79,119,0.08),transparent_55%)] dark:bg-[radial-gradient(1200px_600px_at_20%_0%,rgba(28,118,186,0.18),transparent_60%),radial-gradient(900px_500px_at_90%_10%,rgba(14,79,119,0.14),transparent_55%)]">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/70 backdrop-blur dark:border-slate-800 dark:bg-slate-950/60">
        <div className="flex w-full items-center justify-between gap-4 px-4 py-3 md:px-6">
          <div className="flex items-center gap-3">
            <Link href="/admin/dashboard" className="inline-flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="AK-TECHNOLOGY"
                width={132}
                height={40}
                priority
                className="dark:invert dark:brightness-0 dark:contrast-200"
              />
            </Link>
            <span className="hidden h-4 w-px bg-slate-200 sm:inline-block dark:bg-slate-800" />
            <p className="hidden text-sm font-medium text-slate-600 sm:block dark:text-slate-300">{title}</p>
          </div>
          <div className="flex items-center gap-2">
            {actions}
            <LanguageToggle />
            <ThemeToggle />
            <Link
              href="/"
              className="hidden h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:border-slate-400 md:inline-flex dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600"
            >
              View site
            </Link>
          </div>
        </div>
      </header>

      <div className="grid w-full grid-cols-1 gap-6 px-4 py-6 md:grid-cols-[280px_1fr] md:px-6">
        <div className="md:sticky md:top-20 md:h-[calc(100vh-104px)] md:self-start">
          <AdminSidebar
            items={[...NAV]}
            footer={
              <>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
                  Tip: Use <span className="font-semibold">Categories</span> to power filters on products and services.
                </div>
                <form action={logoutAction} className="mt-3">
                  <button className="inline-flex h-10 w-full items-center justify-center rounded-2xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600">
                    Logout
                  </button>
                </form>
              </>
            }
          />
        </div>

        <section className="min-w-0">
          <div className="rounded-3xl border border-slate-200 bg-white/85 p-5 shadow-sm backdrop-blur sm:p-6 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-50">{title}</h1>
                {subtitle ? <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{subtitle}</p> : null}
              </div>
            </div>
          </div>

          <div className="mt-6">{children}</div>
        </section>
      </div>
    </div>
  );
}
