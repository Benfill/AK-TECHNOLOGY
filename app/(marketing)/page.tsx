import Link from "next/link";
import { getAllProductsSafe } from "@/lib/products";
import SectionHeading from "@/components/SectionHeading";
import FaqAccordion from "@/components/home/FaqAccordion";
import ContactForm from "@/components/home/ContactForm";
import NewsletterForm from "@/components/home/NewsletterForm";
import HeroFX from "@/components/home/HeroFX";
import BrandMarquee from "@/components/home/BrandMarquee";
import FeaturedCarousel from "@/components/home/FeaturedCarousel";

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
  { name: "HP", logoSrc: "/brands/hp.svg" },
  { name: "Epson", logoSrc: "/brands/epson.svg" },
  { name: "Canon", logoSrc: "/brands/canon.svg" },
  { name: "Fortinet", logoSrc: "/brands/fortinet.svg" },
  { name: "Dahua", logoSrc: "/brands/dahua.svg" },
  { name: "Cisco", logoSrc: "/brands/cisco.svg" },
  { name: "Ubiquiti", logoSrc: "/brands/ubiquiti.svg" },
  { name: "Microsoft", logoSrc: "/brands/microsoft.svg" }
] as const;

export default async function HomePage() {
  const { products: allProducts, error } = await getAllProductsSafe();
  const featured = allProducts.slice(0, 6);

  return (
    <main>
      <section id="hero" className="relative overflow-hidden border-b border-slate-200 bg-white">
        <HeroFX />
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-white/70 px-3 py-1 text-xs font-semibold text-brand-700 shadow-sm backdrop-blur">
                <Icon name="spark" className="h-4 w-4" />
                Your satisfaction is our obsession
              </div>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                Equip, secure, and support your workplace — end to end.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                Product catalog, installation, and after‑sales service — with clear quotes and fast response.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm backdrop-blur">
                  <p className="text-xs font-semibold text-slate-700">15+ years</p>
                  <p className="mt-1 text-sm text-slate-600">Experience</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm backdrop-blur">
                  <p className="text-xs font-semibold text-slate-700">3,000+ references</p>
                  <p className="mt-1 text-sm text-slate-600">Products & parts</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm backdrop-blur">
                  <p className="text-xs font-semibold text-slate-700">Delivery & install</p>
                  <p className="mt-1 text-sm text-slate-600">Available</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center rounded-xl bg-brand-500 px-5 py-3 text-sm font-medium text-white hover:bg-brand-700"
                >
                  View catalog
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 hover:border-slate-400"
                >
                  Services
                </Link>
                <a
                  href="#featured"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 hover:border-slate-400"
                >
                  Featured
                </a>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-500 to-brand-700 p-1 shadow-lg">
                <div className="rounded-3xl bg-white/10 p-8 text-white backdrop-blur">
                  <p className="text-sm/6 text-white/80">Fast quote workflow</p>
                  <h2 className="mt-2 text-xl font-semibold tracking-tight">Short pages. Clear requests.</h2>
                  <ul className="mt-4 space-y-3 text-sm">
                    <li className="flex gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-white/90" />
                      Product lead form ready for Google Sheets
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-white/90" />
                      Category browsing for products & services
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-white/90" />
                      Installation, maintenance, and after‑sales support
                    </li>
                  </ul>
                  <div className="mt-6 rounded-2xl bg-white/10 p-4 text-xs text-white/80">
                    Tip: add items from the dashboard, then share product/service links with clients.
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <p className="text-sm font-semibold text-slate-900">Free delivery</p>
                  <p className="mt-1 text-sm text-slate-600">On selected offers</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <p className="text-sm font-semibold text-slate-900">Installation</p>
                  <p className="mt-1 text-sm text-slate-600">On-site setup</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <p className="text-sm font-semibold text-slate-900">After‑sales</p>
                  <p className="mt-1 text-sm text-slate-600">SAV & support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-6xl px-6 py-14">
        <SectionHeading
          eyebrow="Catalog"
          title="Browse by category"
          description="Fast access to the main business categories — inspired by our classic catalog."
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.name}
              href={`/products?category=${encodeURIComponent(c.name)}`}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-500/10 blur-2xl transition group-hover:bg-brand-500/20" />
              <div className="relative flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-50 text-slate-800 ring-1 ring-slate-200 transition group-hover:bg-white group-hover:ring-slate-300">
                  <Icon name={c.icon} className="h-5 w-5" />
                </span>
                <p className="text-sm font-semibold text-slate-900">{c.name}</p>
              </div>
              <p className="mt-2 text-sm text-slate-600">{c.description}</p>
              <p className="mt-4 text-sm font-medium text-brand-500">Explore →</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="value" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
            <SectionHeading
              eyebrow="Why us"
              title="A business-first IT partner"
              description="We focus on fast delivery, clear advice, and reliable after‑sales — so your team stays productive."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { t: "Clear recommendations", d: "Shortlists based on your budget and use case." },
                { t: "Trusted brands", d: "Reliable manufacturers and compatible parts." },
                { t: "Installation on request", d: "On-site setup, configuration and handover." },
                { t: "After‑sales service", d: "Maintenance, troubleshooting and warranty follow‑up." }
              ].map((it) => (
                <div
                  key={it.t}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm transition hover:-translate-y-0.5 hover:bg-white"
                >
                  <p className="text-sm font-semibold text-slate-900">{it.t}</p>
                  <p className="mt-2 text-sm text-slate-600">{it.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <SectionHeading
              eyebrow="About"
              title="A practical partner for IT and office needs"
              description="We help businesses equip, secure, and maintain their work environments — with clear recommendations and dependable support."
            />
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm font-semibold text-slate-900">Our approach</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-500" />
                  Shortlists instead of endless options.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-500" />
                  Clear quotes: model, specs, warranty, delivery.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-500" />
                  Setup + follow‑up support when you need it.
                </li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200">
                  Installation
                </span>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200">
                  Repair
                </span>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200">
                  Network
                </span>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200">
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
            eyebrow="Services"
            title="Everything around the product"
            description="From installation to maintenance — so your team stays productive."
          />
          <Link href="/services" className="text-sm font-medium text-brand-500 hover:text-brand-700">
            View all →
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
            >
              <p className="text-sm font-semibold text-slate-900">{s.title}</p>
              <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="featured" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="flex items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Featured"
              title="Featured products"
              description="A quick gallery of what we provide — with images and category tags."
            />
            <Link href="/products" className="text-sm font-medium text-brand-500 hover:text-brand-700">
              View all →
            </Link>
          </div>

          {error ? (
            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              Products failed to load from Google Sheets. {error}
            </div>
          ) : null}

          <div className="mt-8">
            {featured.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm">
                No products yet. Add products from the admin dashboard to populate this gallery.
              </div>
            ) : (
              <FeaturedCarousel products={featured} />
            )}
          </div>
        </div>
      </section>

      <section id="brands" className="mx-auto max-w-6xl px-6 py-14">
        <SectionHeading
          eyebrow="Brands"
          title="Trusted partners"
          description="We work with widely used enterprise and SMB brands."
        />
        <div className="mt-8">
          <BrandMarquee brands={[...BRANDS]} />
        </div>
      </section>

      <section id="faq" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <SectionHeading
            eyebrow="FAQ"
            title="Quick answers"
            description="If you don’t see your question, send us a message."
          />
          <div className="mt-8 max-w-3xl">
            <FaqAccordion items={[...FAQ]} />
          </div>
        </div>
      </section>

      <section id="newsletter" className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-8 rounded-3xl bg-gradient-to-br from-brand-500 to-brand-700 p-8 text-white sm:p-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold text-white/80">Newsletter</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">Get new products and offers.</h2>
            <p className="mt-2 text-sm text-white/80">
              Short emails. No spam. Unsubscribe anytime.
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 p-4">
            <NewsletterForm />
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <SectionHeading
            eyebrow="Contact"
            title="Tell us what you need"
            description="Prefer email or phone? Use the details below — or send a quick message."
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-5">
            <div className="grid gap-4 lg:col-span-2">
              <a
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-slate-300"
                href="mailto:contact@aktechnology.ma"
              >
                <p className="text-sm font-semibold text-slate-900">Email</p>
                <p className="mt-1 text-sm text-slate-600">contact@aktechnology.ma</p>
              </a>
              <a
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-slate-300"
                href="tel:0539997272"
              >
                <p className="text-sm font-semibold text-slate-900">Phone</p>
                <p className="mt-1 text-sm text-slate-600">05 39 99 72 72</p>
              </a>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
                For product-specific quotes, open a product and use the quote form on its page.
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-3">
              <ContactForm />
              <p className="mt-4 text-xs text-slate-500">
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
