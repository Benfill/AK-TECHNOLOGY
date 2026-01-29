import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { logoutAction } from "./actions";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  requireAdmin();

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <nav className="flex items-center gap-5 text-sm font-medium">
            <Link className="text-slate-700 hover:text-brand-700" href="/admin/products">
              Products
            </Link>
            <Link className="text-slate-700 hover:text-brand-700" href="/">
              View site
            </Link>
          </nav>

          <form action={logoutAction}>
            <button className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:border-slate-400">
              Logout
            </button>
          </form>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
}

