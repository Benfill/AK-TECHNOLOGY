import { getServerLang } from "@/lib/i18n/server";
import { t } from "@/lib/i18n/shared";
import { SITE } from "@/lib/site";

export default function SiteFooter() {
  const lang = getServerLang();
  const tt = (key: Parameters<typeof t>[1]) => t(lang, key);
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 lg:grid-cols-5">
        <div>
          <p className="text-sm font-semibold text-slate-900">{SITE.brand}</p>
          <p className="mt-3 text-sm text-slate-600">
            {tt("footer_desc")}
          </p>
          <div className="mt-5 space-y-2 text-sm">
            <a className="block text-slate-600 hover:text-slate-900" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            <a className="block text-slate-600 hover:text-slate-900" href={`tel:${SITE.phoneTel}`}>
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-900">{tt("footer_company")}</p>
          <div className="mt-4 space-y-2 text-sm">
            <a className="block text-slate-600 hover:text-slate-900" href="/#about">
              {tt("footer_about")}
            </a>
            <a className="block text-slate-600 hover:text-slate-900" href="/#services">
              {tt("nav_services")}
            </a>
            <a className="block text-slate-600 hover:text-slate-900" href="/#faq">
              {tt("footer_faq")}
            </a>
            <a className="block text-slate-600 hover:text-slate-900" href="/#contact">
              {tt("footer_contact")}
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-900">{tt("footer_catalog")}</p>
          <div className="mt-4 space-y-2 text-sm">
            <a className="block text-slate-600 hover:text-slate-900" href="/products?category=IT%20Equipment">
              IT Equipment
            </a>
            <a
              className="block text-slate-600 hover:text-slate-900"
              href="/products?category=Office%20Furniture"
            >
              Office Furniture
            </a>
            <a
              className="block text-slate-600 hover:text-slate-900"
              href="/products?category=Security%20Systems"
            >
              Security Systems
            </a>
            <a
              className="block text-slate-600 hover:text-slate-900"
              href="/products?category=Office%20Supplies"
            >
              Office Supplies
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-900">{tt("footer_social")}</p>
          <div className="mt-4 space-y-2 text-sm">
            <a
              className="block text-slate-600 hover:text-slate-900"
              href={SITE.social.facebook}
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>
            <a
              className="block text-slate-600 hover:text-slate-900"
              href={SITE.social.instagram}
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a
              className="block text-slate-600 hover:text-slate-900"
              href={SITE.social.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-900">{tt("footer_legal")}</p>
          <div className="mt-4 space-y-2 text-sm">
            <a className="block text-slate-600 hover:text-slate-900" href="/legal/support">
              {tt("footer_support")}
            </a>
            <a className="block text-slate-600 hover:text-slate-900" href="/legal/privacy">
              {tt("footer_privacy")}
            </a>
            <a className="block text-slate-600 hover:text-slate-900" href="/legal/returns">
              {tt("footer_returns")}
            </a>
            <a className="block text-slate-600 hover:text-slate-900" href="/legal/shipping">
              {tt("footer_shipping")}
            </a>
            <a className="block text-slate-600 hover:text-slate-900" href="/legal/terms">
              {tt("footer_terms")}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-6 text-sm text-slate-600">
          <p>© {new Date().getFullYear()} {SITE.brand}</p>
          <p className="text-xs text-slate-500">{tt("footer_builtWith")}</p>
        </div>
      </div>
    </footer>
  );
}
