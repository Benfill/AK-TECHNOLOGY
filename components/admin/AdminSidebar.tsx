"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = { href: string; label: string };

export default function AdminSidebar({
  items,
  footer
}: {
  items: NavItem[];
  footer?: React.ReactNode;
}) {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/admin/dashboard") return pathname === "/admin" || pathname === "/admin/dashboard";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <aside className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-950/60">
      <nav className="grid flex-1 gap-1 overflow-auto pr-1">
        {items.map((it) => {
          const active = isActive(it.href);
          return (
            <Link
              key={it.href}
              href={it.href}
              aria-current={active ? "page" : undefined}
              className={[
                "rounded-2xl px-3 py-2 text-sm font-medium transition",
                active
                  ? "bg-brand-500 text-white shadow-sm"
                  : "text-slate-700 hover:bg-slate-50 hover:text-brand-700 dark:text-slate-200 dark:hover:bg-slate-900/60 dark:hover:text-brand-100"
              ].join(" ")}
            >
              {it.label}
            </Link>
          );
        })}
      </nav>

      {footer ? <div className="mt-4">{footer}</div> : null}
    </aside>
  );
}
