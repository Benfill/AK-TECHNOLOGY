import Image from "next/image";

function sanitizeWhatsAppNumber(raw: string) {
  return raw.replace(/[^\d]/g, "");
}

export default function WhatsAppWidget() {
  const rawNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const number = sanitizeWhatsAppNumber(rawNumber);
  if (!number) return null;

  const message =
    process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ??
    "Hello AK-TECHNOLOGY, I’d like to request a quote.";
  const href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-[90] inline-flex items-center gap-3 rounded-2xl border border-emerald-200 bg-white/90 px-4 py-3 shadow-lg backdrop-blur transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-emerald-500/20 dark:border-emerald-900/60 dark:bg-slate-950/80"
    >
      <span className="relative grid h-10 w-10 place-items-center rounded-2xl bg-emerald-500">
        <span className="absolute inset-0 rounded-2xl bg-emerald-500/60 blur-md opacity-0 transition group-hover:opacity-100" />
        <Image
          src="/whatsapp.svg"
          alt=""
          width={22}
          height={22}
          className="relative"
          priority={false}
        />
      </span>
      <span className="hidden flex-col leading-tight sm:flex">
        <span className="text-sm font-semibold text-slate-900 dark:text-slate-50">WhatsApp</span>
        <span className="text-xs text-slate-600 dark:text-slate-300">Fast quote & support</span>
      </span>
      <span className="absolute -left-3 -top-3 h-6 w-6 animate-ping rounded-full bg-emerald-500/20 opacity-0 group-hover:opacity-100" />
    </a>
  );
}
