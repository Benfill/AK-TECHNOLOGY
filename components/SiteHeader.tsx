"use client";

import Image from "next/image";
import Link from "next/link";
import MobileNav from "@/components/MobileNav";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLang } from "@/components/i18n/useLang";
import { t, type I18nKey } from "@/lib/i18n/shared";
import { SITE } from "@/lib/site";
import { firebaseClientEnabled, getFirebaseAuth } from "@/lib/firebaseClient";
import { onAuthStateChanged } from "firebase/auth";
import ThemeToggle from "@/components/ThemeToggle";

type Category = { id: string; name: string; kind: "product" | "service" | "both" };

const NAV = [
  { href: "/products", key: "nav_products" },
  { href: "/services", key: "nav_services" },
  { href: "/about", key: "nav_about" },
  { href: "/#faq", key: "nav_faq" },
  { href: "/#contact", key: "nav_contact" }
] as const satisfies ReadonlyArray<{ href: string; key: I18nKey }>;

export default function SiteHeader() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [admin, setAdmin] = useState(false);
  const { lang, setLang } = useLang();
  const [catsOpen, setCatsOpen] = useState(false);
  const catsRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const [catsRes, adminRes] = await Promise.all([
        fetch("/api/categories")
          .then((r) => (r.ok ? (r.json() as Promise<{ categories?: Category[] }>) : null))
          .catch(() => null),
        fetch("/api/admin/me")
          .then((r) => (r.ok ? (r.json() as Promise<{ admin?: boolean }>) : null))
          .catch(() => null)
      ]);

      if (cancelled) return;
      setCategories(catsRes?.categories && Array.isArray(catsRes.categories) ? catsRes.categories : []);
      const isAdminCookie = Boolean(adminRes?.admin);
      setAdmin(isAdminCookie);

      // If user is signed in with Firebase on the front-office,
      // try to upgrade to admin session cookie (so "Dashboard" appears).
      if (!isAdminCookie) {
        try {
          if (!firebaseClientEnabled()) return;
          const auth = getFirebaseAuth();
          const unsub = onAuthStateChanged(auth, async (u) => {
            unsub();
            if (!u) return;
            try {
              const idToken = await u.getIdToken();
              const res = await fetch("/api/admin/session", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ idToken })
              });
              if (res.ok) setAdmin(true);
            } catch {
              // ignore
            }
          });
        } catch {
          // ignore
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!catsOpen) return;
    function onPointerDown(e: PointerEvent) {
      const el = catsRef.current;
      if (!el) return;
      if (!el.contains(e.target as Node)) setCatsOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setCatsOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [catsOpen]);

  useEffect(() => {
    setCatsOpen(false);
  }, [pathname]);

  const { productCats, serviceCats } = useMemo(() => {
    const productCats = categories.filter((c) => c.kind === "product" || c.kind === "both");
    const serviceCats = categories.filter((c) => c.kind === "service" || c.kind === "both");
    return { productCats, serviceCats };
  }, [categories]);

  const tt = (key: I18nKey) => t(lang, key);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <div className="border-b border-slate-100 dark:border-slate-800/70">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-6 py-2 text-xs text-slate-600 dark:text-slate-300">
          <div className="flex flex-wrap items-center gap-4">
            <a className="hover:text-slate-900 dark:hover:text-white" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            <a className="hover:text-slate-900 dark:hover:text-white" href={`tel:${SITE.phoneTel}`}>
              {SITE.phoneDisplay}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a
              className="hover:text-slate-900 dark:hover:text-white"
              href={SITE.social.facebook}
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>
            <a
              className="hover:text-slate-900 dark:hover:text-white"
              href={SITE.social.instagram}
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a
              className="hover:text-slate-900 dark:hover:text-white"
              href={SITE.social.linkedin}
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
          <Image
            src="/logo.png"
            alt="AK-TECHNOLOGY"
            width={140}
            height={48}
            priority
            className="dark:invert dark:brightness-0 dark:contrast-200"
          />
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
          {NAV.map((it) => (
            <Link
              key={it.href}
              className="text-slate-700 hover:text-brand-700 dark:text-slate-200 dark:hover:text-brand-100"
              href={it.href}
            >
              {tt(it.key)}
            </Link>
          ))}

          <div ref={catsRef} className="relative">
            <button
              type="button"
              onClick={() => setCatsOpen((v) => !v)}
              aria-haspopup="menu"
              aria-expanded={catsOpen}
              className="inline-flex items-center gap-2 text-slate-700 hover:text-brand-700 dark:text-slate-200 dark:hover:text-brand-100"
            >
              {tt("nav_categories")}
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" aria-hidden="true">
                <path
                  d="M6 8l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {catsOpen ? (
              <div className="absolute left-0 top-11 z-50 w-[380px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-950">
                <div className="grid gap-1 p-3">
                  <p className="px-2 py-1 text-xs font-semibold text-slate-500 dark:text-slate-400">{tt("nav_productsGroup")}</p>
                  <Link
                    className="rounded-xl px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-slate-900"
                    href="/products"
                    onClick={() => setCatsOpen(false)}
                  >
                    {tt("nav_allProducts")}
                  </Link>
                  {productCats.length ? (
                    productCats.map((c) => (
                      <Link
                        key={c.id}
                        className="rounded-xl px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-slate-900"
                        href={`/products?category=${encodeURIComponent(c.name)}`}
                        onClick={() => setCatsOpen(false)}
                      >
                        {c.name}
                      </Link>
                    ))
                  ) : (
                    <p className="px-3 py-2 text-sm text-slate-500 dark:text-slate-400">{tt("nav_noProductCats")}</p>
                  )}
                </div>
                <div className="border-t border-slate-200 dark:border-slate-800" />
                <div className="grid gap-1 p-3">
                  <p className="px-2 py-1 text-xs font-semibold text-slate-500 dark:text-slate-400">{tt("nav_servicesGroup")}</p>
                  <Link
                    className="rounded-xl px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-slate-900"
                    href="/services"
                    onClick={() => setCatsOpen(false)}
                  >
                    {tt("nav_allServices")}
                  </Link>
                  {serviceCats.length ? (
                    serviceCats.map((c) => (
                      <Link
                        key={c.id}
                        className="rounded-xl px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-slate-900"
                        href={`/services?category=${encodeURIComponent(c.name)}`}
                        onClick={() => setCatsOpen(false)}
                      >
                        {c.name}
                      </Link>
                    ))
                  ) : (
                    <p className="px-3 py-2 text-sm text-slate-500 dark:text-slate-400">{tt("nav_noServiceCats")}</p>
                  )}
                </div>
              </div>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-white/80 p-1 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-950/60">
              <button
                type="button"
                onClick={() => setLang("fr")}
                className={[
                  "inline-flex h-8 items-center justify-center rounded-full px-3 text-xs font-semibold transition",
                  lang === "fr"
                    ? "bg-brand-500 text-white"
                    : "text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900/60"
                ].join(" ")}
                aria-label="Français"
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={[
                  "inline-flex h-8 items-center justify-center rounded-full px-3 text-xs font-semibold transition",
                  lang === "en"
                    ? "bg-brand-500 text-white"
                    : "text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900/60"
                ].join(" ")}
                aria-label="English"
              >
                EN
              </button>
            </div>
            <ThemeToggle />
          </div>

          {admin ? (
            <Link
              className="inline-flex h-10 items-center justify-center rounded-xl bg-brand-500 px-4 text-sm font-semibold text-white hover:bg-brand-700"
              href="/admin/dashboard"
            >
              {tt("nav_dashboard")}
            </Link>
          ) : (
            <Link className="text-slate-700 hover:text-brand-700 dark:text-slate-200 dark:hover:text-brand-100" href="/account">
              {tt("nav_login")}
            </Link>
          )}
        </nav>
        <MobileNav
          items={[
            ...NAV.map((it) => ({ href: it.href, label: tt(it.key) })),
            { href: "/categories", label: tt("nav_categories") },
            admin
              ? { href: "/admin/dashboard", label: tt("nav_dashboard") }
              : { href: "/account", label: tt("nav_login") }
          ]}
        />
      </div>
    </header>
  );
}
