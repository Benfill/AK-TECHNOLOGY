import { getServerLang } from "@/lib/i18n/server";
import { t } from "@/lib/i18n/shared";
import SectionHeading from "@/components/SectionHeading";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function AboutPage() {
  const lang = getServerLang();
  const tt = (key: Parameters<typeof t>[1]) => t(lang, key);

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <SectionHeading
        eyebrow={tt("home_aboutEyebrow")}
        title={tt("home_aboutTitle")}
        description={tt("home_aboutDesc")}
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/40">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">{tt("home_approachTitle")}</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-500" />
              {tt("home_approach1")}
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-500" />
              {tt("home_approach2")}
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-500" />
              {tt("home_approach3")}
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Installation", "Repair", "Network", "Security"].map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200 dark:bg-slate-950 dark:text-slate-200 dark:ring-slate-800"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
            {lang === "fr" ? "À propos" : "Who we are"}
          </p>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            {lang === "fr"
              ? `${SITE.brand} accompagne les entreprises avec des produits IT, des services de sécurité et un support durable. Nous livrons, installons et assurons le suivi — avec des devis clairs et une réponse rapide.`
              : `${SITE.brand} supports businesses with IT products, security systems, and reliable after‑sales support. We deliver, install, and follow through — with clear quotes and fast response.`}
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/40">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {lang === "fr" ? "15+ ans d’expérience" : "15+ years experience"}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {lang === "fr" ? "Projets IT, sécurité et déploiements." : "IT projects, security, and deployments."}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/40">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {lang === "fr" ? "SAV & support" : "After‑sales support"}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {lang === "fr" ? "Assistance rapide et suivi fiable." : "Fast assistance and reliable follow‑up."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
