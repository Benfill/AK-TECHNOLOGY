import Image from "next/image";

type Brand = { name: string; logoSrc: string };

export default function BrandMarquee({ brands }: { brands: Brand[] }) {
  const items = [...brands, ...brands];
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex gap-3 p-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex min-w-full animate-marquee gap-3 hover:[animation-play-state:paused]">
          {items.map((b, idx) => (
            <div
              key={`${b.name}-${idx}`}
              className="group flex h-14 min-w-[180px] items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 px-4 text-slate-800 transition hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-100 dark:hover:border-slate-700 dark:hover:bg-slate-900"
            >
              <Image
                src={b.logoSrc}
                alt={b.name}
                width={160}
                height={48}
                unoptimized
                className="h-7 w-auto opacity-80 grayscale transition group-hover:opacity-100 group-hover:grayscale-0 dark:opacity-90"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
