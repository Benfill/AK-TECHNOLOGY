import Image from "next/image";
import Link from "next/link";

export default function AuthCard({
  title,
  subtitle,
  children,
  footer
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[radial-gradient(1200px_600px_at_20%_0%,rgba(28,118,186,0.10),transparent_60%),radial-gradient(900px_500px_at_90%_10%,rgba(14,79,119,0.08),transparent_55%)] dark:bg-[radial-gradient(1200px_600px_at_20%_0%,rgba(28,118,186,0.18),transparent_60%),radial-gradient(900px_500px_at_90%_10%,rgba(14,79,119,0.14),transparent_55%)]">
      <div className="mx-auto flex max-w-md flex-col px-6 py-14">
        <Link href="/" className="inline-flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="AK-TECHNOLOGY"
            width={140}
            height={48}
            priority
            className="dark:invert dark:brightness-0 dark:contrast-200"
          />
        </Link>

        <h1 className="mt-8 text-2xl font-semibold text-slate-900 dark:text-slate-50">{title}</h1>
        {subtitle ? <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{subtitle}</p> : null}

        <div className="mt-6 rounded-3xl border border-slate-200 bg-white/85 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
          {children}
          {footer ? <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">{footer}</div> : null}
        </div>
      </div>
    </main>
  );
}
