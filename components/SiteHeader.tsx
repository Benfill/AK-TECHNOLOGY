import Image from "next/image";
import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="border-b border-slate-100">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-6 py-2 text-xs text-slate-600">
          <div className="flex flex-wrap items-center gap-4">
            <a className="hover:text-slate-900" href="mailto:contact@aktechnology.ma">
              contact@aktechnology.ma
            </a>
            <a className="hover:text-slate-900" href="tel:0539997272">
              05 39 99 72 72
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a
              className="hover:text-slate-900"
              href="https://www.facebook.com/AKTECHNOLOGYTETOUAN/"
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>
            <a
              className="hover:text-slate-900"
              href="https://www.instagram.com/aktechnologytetouan/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a
              className="hover:text-slate-900"
              href="https://ma.linkedin.com/company/ak-technology-morroco"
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
          <Image src="/logo.png" alt="AK-TECHNOLOGY" width={140} height={48} priority />
        </Link>
        <nav className="flex items-center gap-5 text-sm font-medium">
          <Link className="text-slate-700 hover:text-brand-700" href="/products">
            Products
          </Link>
          <Link className="text-slate-700 hover:text-brand-700" href="/admin">
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}

