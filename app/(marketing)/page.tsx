import Link from "next/link";
import { getAllProductsSafe } from "@/lib/products";
import SectionHeading from "@/components/SectionHeading";
import FaqAccordion from "@/components/home/FaqAccordion";
import ContactForm from "@/components/home/ContactForm";
import NewsletterForm from "@/components/home/NewsletterForm";
import HeroFX from "@/components/home/HeroFX";
import BrandMarquee from "@/components/home/BrandMarquee";
import FeaturedCarousel from "@/components/home/FeaturedCarousel";
import { getServerLang } from "@/lib/i18n/server";
import { t } from "@/lib/i18n/shared";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

const CATEGORIES = [
  {
    name: "IT Equipment",
    description: "Laptops, desktops, printers, servers and accessories.",
    icon: "devices"
  },
  {
    name: "Office Furniture",
    description: "Ergonomic desks, chairs, storage and meeting rooms.",
    icon: "chair"
  },
  {
    name: "Security Systems",
    description: "CCTV, access control, alarms and monitoring.",
    icon: "shield"
  },
  {
    name: "Office Supplies",
    description: "Consumables, paper, ink/toner and daily essentials.",
    icon: "box"
  }
] as const;

function Icon({
  name,
  className
}: {
  name: (typeof CATEGORIES)[number]["icon"] | "spark";
  className?: string;
}) {
  const cls = className ?? "h-5 w-5";

  if (name === "spark") {
    return (
      <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
        <path
          d="M12 2l1.2 4.2L18 8l-4.8 1.8L12 14l-1.2-4.2L6 8l4.8-1.8L12 2Z"
          className="fill-brand-500"
          opacity="0.9"
        />
        <path
          d="M19 13l.8 2.9L23 17l-3.2 1.1L19 21l-.8-2.9L15 17l3.2-1.1L19 13Z"
          className="fill-brand-700"
          opacity="0.7"
        />
      </svg>
    );
  }

  if (name === "devices") {
    return (
      <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
        <path
          d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5V14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path d="M8 20h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M12 16v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "chair") {
    return (
      <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
        <path d="M8 10a4 4 0 1 1 8 0v4H8v-4Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M7 14v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M17 14v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M6.5 20h11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "shield") {
    return (
      <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
        <path
          d="M12 3l7 3v6c0 5-3 8.5-7 9.8C8 20.5 5 17 5 12V6l7-3Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M9.5 12l1.8 1.8 3.6-3.6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
      <path d="M7 8h10v12H7V8Z" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

const SERVICES = [
  {
    title: "Installation & setup",
    desc: "On-site installation, configuration and handover."
  },
  {
    title: "Maintenance & repair",
    desc: "Preventive maintenance and fast troubleshooting."
  },
  {
    title: "Network administration",
    desc: "Wi‑Fi, switching, routing, VPN and monitoring."
  },
  {
    title: "Security & surveillance",
    desc: "Firewall, endpoint protection, CCTV and access control."
  },
  {
    title: "Printing solutions",
    desc: "Printers, consumables, managed printing."
  },
  {
    title: "After‑sales support",
    desc: "Warranty follow‑up and reliable support."
  }
] as const;

const FAQ = [
  {
    q: "How fast do you reply to quote requests?",
    a: "Usually within the same business day.\nFor urgent requests, add “urgent” in your message."
  },
  {
    q: "Do you deliver and install?",
    a: "Yes — delivery and installation can be included depending on the product and location."
  },
  {
    q: "Can you help choose the right model?",
    a: "Absolutely. Tell us your use case, quantity and budget and we’ll propose the best options."
  },
  {
    q: "Do you provide after-sales service?",
    a: "Yes. We support you after delivery with troubleshooting and warranty follow-up."
  }
] as const;

const BRANDS = [
  { name: "Lenovo", logoSrc: "/brands/lenovo.svg" },
  { name: "Dell", logoSrc: "/brands/dell.svg" },
  { name: "HP", logoSrc: "/brands/hp.png" },
  { name: "Epson", logoSrc: "/brands/epson.png" },
  { name: "Canon", logoSrc: "/brands/canon.svg" },
  { name: "Fortinet", logoSrc: "/brands/fortinet.svg" },
  { name: "APPLE", logoSrc: "/brands/apple.svg" },
  { name: "Logitech", logoSrc: "/brands/logitech.png" },
  { name: "Ubiquiti", logoSrc: "/brands/ubiquiti.svg" },
  { name: "Microsoft", logoSrc: "/brands/microsoft.svg" }
] as const;

export default async function HomePage() {
  const lang = getServerLang();
  const tt = (key: Parameters<typeof t>[1]) => t(lang, key);
  const { products: allProducts, error } = await getAllProductsSafe();
  const featured = allProducts.slice(0, 6);
  const servicesCopy =
    lang === "fr"
      ? ([
          { title: "Installation & configuration", desc: "Installation sur site, configuration et remise en main." },
          { title: "Maintenance & réparation", desc: "Maintenance préventive et dépannage rapide." },
          { title: "Administration réseau", desc: "Wi‑Fi, switching, routing, VPN et monitoring." },
          { title: "Sécurité & surveillance", desc: "Firewall, protection endpoint, CCTV et contrôle d’accès." },
          { title: "Solutions d’impression", desc: "Imprimantes, consommables et configuration pour équipes." },
          { title: "SAV & support", desc: "Suivi de garantie et support fiable." }
        ] as const)
      : SERVICES;

  const faqCopy =
    lang === "fr"
      ? ([
          {
            q: "Sous quel délai répondez-vous aux demandes de devis ?",
            a: "Généralement le jour même (ouvré).\nPour les urgences, indiquez “urgent” dans le message."
          },
          {
            q: "Faites-vous la livraison et l’installation ?",
            a: "Oui — selon le produit et la localisation, la livraison et l’installation peuvent être incluses."
          },
          {
            q: "Pouvez-vous nous aider à choisir le bon modèle ?",
            a: "Bien sûr. Dites-nous l’usage, la quantité et le budget et nous proposerons les meilleurs choix."
          },
          {
            q: "Proposez-vous un service après-vente ?",
            a: "Oui. Nous assurons le suivi après livraison : dépannage et suivi de garantie."
          }
        ] as const)
      : FAQ;

  return (
    <main>
      <section id="hero" className="relative overflow-hidden border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <HeroFX />
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-white/70 px-3 py-1 text-xs font-semibold text-brand-700 shadow-sm backdrop-blur dark:bg-slate-950/60 dark:text-brand-100">
                <Icon name="spark" className="h-4 w-4" />
                {tt("home_badge")}
              </div>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl dark:text-slate-50">
                {tt("home_heroTitle")}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {tt("home_heroDesc")}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/50">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">{tt("home_statExperienceTitle")}</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{tt("home_statExperienceDesc")}</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/50">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">{tt("home_statRefsTitle")}</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{tt("home_statRefsDesc")}</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/50">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">{tt("home_statDeliveryTitle")}</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{tt("home_statDeliveryDesc")}</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center rounded-xl bg-brand-500 px-5 py-3 text-sm font-medium text-white hover:bg-brand-700"
                >
                  {tt("home_ctaCatalog")}
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
                >
                  {tt("home_ctaServices")}
                </Link>
                <a
                  href="#featured"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
                >
                  {tt("home_ctaFeatured")}
                </a>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-500 to-brand-700 p-1 shadow-lg">
                <div className="rounded-3xl bg-white/10 p-8 text-white backdrop-blur">
                  <p className="text-sm/6 text-white/80">{tt("home_fastWorkflowEyebrow")}</p>
                  <h2 className="mt-2 text-xl font-semibold tracking-tight">{tt("home_fastWorkflowTitle")}</h2>
                  <ul className="mt-4 space-y-3 text-sm">
                    <li className="flex gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-white/90" />
                      {tt("home_fastWorkflowItem1")}
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-white/90" />
                      {tt("home_fastWorkflowItem2")}
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-white/90" />
                      {tt("home_fastWorkflowItem3")}
                    </li>
                  </ul>
                  <div className="mt-6 rounded-2xl bg-white/10 p-4 text-xs text-white/80">
                    {tt("home_tip")}
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">{tt("home_valueDeliveryTitle")}</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{tt("home_valueDeliveryDesc")}</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">{tt("home_valueInstallTitle")}</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{tt("home_valueInstallDesc")}</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">{tt("home_valueSupportTitle")}</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{tt("home_valueSupportDesc")}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-6xl px-6 py-14">
        <SectionHeading
          eyebrow={tt("home_catalogEyebrow")}
          title={tt("home_catalogTitle")}
          description={tt("home_catalogDesc")}
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.name}
              href={`/products?category=${encodeURIComponent(c.name)}`}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-500/10 blur-2xl transition group-hover:bg-brand-500/20" />
              <div className="relative flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-50 text-slate-800 ring-1 ring-slate-200 transition group-hover:bg-white group-hover:ring-slate-300 dark:bg-slate-950 dark:text-slate-100 dark:ring-slate-800 dark:group-hover:bg-slate-950 dark:group-hover:ring-slate-700">
                  <Icon name={c.icon} className="h-5 w-5" />
                </span>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">{c.name}</p>
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{c.description}</p>
              <p className="mt-4 text-sm font-medium text-brand-600 dark:text-brand-200">{tt("home_explore")}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="value" className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
            <SectionHeading
              eyebrow={tt("home_whyEyebrow")}
              title={tt("home_whyTitle")}
              description={tt("home_whyDesc")}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { t: tt("home_why1_t"), d: tt("home_why1_d") },
                { t: tt("home_why2_t"), d: tt("home_why2_d") },
                { t: tt("home_why3_t"), d: tt("home_why3_d") },
                { t: tt("home_why4_t"), d: tt("home_why4_d") }
              ].map((it) => (
                <div
                  key={it.t}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm transition hover:-translate-y-0.5 hover:bg-white dark:border-slate-800 dark:bg-slate-900/40 dark:hover:bg-slate-900"
                >
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">{it.t}</p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{it.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <SectionHeading
              eyebrow={tt("home_aboutEyebrow")}
              title={tt("home_aboutTitle")}
              description={tt("home_aboutDesc")}
            />
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/40">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">{tt("home_approachTitle")}</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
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
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200 dark:bg-slate-950 dark:text-slate-200 dark:ring-slate-800">
                  Installation
                </span>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200 dark:bg-slate-950 dark:text-slate-200 dark:ring-slate-800">
                  Repair
                </span>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200 dark:bg-slate-950 dark:text-slate-200 dark:ring-slate-800">
                  Network
                </span>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200 dark:bg-slate-950 dark:text-slate-200 dark:ring-slate-800">
                  Security
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading
            eyebrow={tt("home_servicesEyebrow")}
            title={tt("home_servicesTitle")}
            description={tt("home_servicesDesc")}
          />
          <Link
            href="/services"
            className="text-sm font-medium text-brand-600 hover:text-brand-800 dark:text-brand-200 dark:hover:text-brand-100"
          >
            {tt("home_viewAll")}
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {servicesCopy.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
            >
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">{s.title}</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="featured" className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="flex items-end justify-between gap-4">
            <SectionHeading
              eyebrow={tt("home_featuredEyebrow")}
              title={tt("home_featuredTitle")}
              description={tt("home_featuredDesc")}
            />
            <Link
              href="/products"
              className="text-sm font-medium text-brand-600 hover:text-brand-800 dark:text-brand-200 dark:hover:text-brand-100"
            >
              {tt("home_viewAll")}
            </Link>
          </div>

          {error ? (
            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-100">
              {tt("home_featuredLoadError")} {error}
            </div>
          ) : null}

          <div className="mt-8">
            {featured.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                {tt("home_featuredEmpty")}
              </div>
            ) : (
              <FeaturedCarousel products={featured} />
            )}
          </div>
        </div>
      </section>

      <section id="brands" className="mx-auto max-w-6xl px-6 py-14">
        <SectionHeading
          eyebrow={tt("home_brandsEyebrow")}
          title={tt("home_brandsTitle")}
          description={tt("home_brandsDesc")}
        />
        <div className="mt-8">
          <BrandMarquee brands={[...BRANDS]} />
        </div>
      </section>

      <section id="faq" className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <SectionHeading
            eyebrow={tt("home_faqEyebrow")}
            title={tt("home_faqTitle")}
            description={tt("home_faqDesc")}
          />
          <div className="mt-8 max-w-3xl">
            <FaqAccordion items={[...faqCopy]} />
          </div>
        </div>
      </section>

      <section id="newsletter" className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-8 rounded-3xl bg-gradient-to-br from-brand-500 to-brand-700 p-8 text-white sm:p-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold text-white/80">{tt("home_newsletterEyebrow")}</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">{tt("home_newsletterTitle")}</h2>
            <p className="mt-2 text-sm text-white/80">{tt("home_newsletterDesc")}</p>
          </div>
          <div className="rounded-2xl bg-white/10 p-4">
            <NewsletterForm />
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <SectionHeading
            eyebrow={tt("home_contactEyebrow")}
            title={tt("home_contactTitle")}
            description={tt("home_contactDesc")}
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-5">
            <div className="grid gap-4 lg:col-span-2">
              <a
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
                href={`mailto:${SITE.email}`}
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">{tt("home_email")}</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{SITE.email}</p>
              </a>
              <a
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
                href={`tel:${SITE.phoneTel}`}
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">{tt("home_phone")}</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{SITE.phoneDisplay}</p>
              </a>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-300">
                {tt("home_contactHint")}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-3 dark:border-slate-800 dark:bg-slate-900">
              <ContactForm />
              <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                Contact messages are saved to the Google Sheet tab{" "}
                <span className="font-medium">Contacts</span>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
