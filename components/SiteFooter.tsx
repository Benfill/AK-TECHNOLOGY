export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 lg:grid-cols-4">
        <div>
          <p className="text-sm font-semibold text-slate-900">AK-TECHNOLOGY</p>
          <p className="mt-3 text-sm text-slate-600">
            Products, installation, and support for IT and office environments.
          </p>
          <div className="mt-5 space-y-2 text-sm">
            <a className="block text-slate-600 hover:text-slate-900" href="mailto:contact@aktechnology.ma">
              contact@aktechnology.ma
            </a>
            <a className="block text-slate-600 hover:text-slate-900" href="tel:0539997272">
              05 39 99 72 72
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-900">Company</p>
          <div className="mt-4 space-y-2 text-sm">
            <a className="block text-slate-600 hover:text-slate-900" href="/#about">
              About
            </a>
            <a className="block text-slate-600 hover:text-slate-900" href="/#services">
              Services
            </a>
            <a className="block text-slate-600 hover:text-slate-900" href="/#faq">
              FAQ
            </a>
            <a className="block text-slate-600 hover:text-slate-900" href="/#contact">
              Contact
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-900">Catalog</p>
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
          <p className="text-sm font-semibold text-slate-900">Social</p>
          <div className="mt-4 space-y-2 text-sm">
            <a
              className="block text-slate-600 hover:text-slate-900"
              href="https://www.facebook.com/AKTECHNOLOGYTETOUAN/"
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>
            <a
              className="block text-slate-600 hover:text-slate-900"
              href="https://www.instagram.com/aktechnologytetouan/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a
              className="block text-slate-600 hover:text-slate-900"
              href="https://ma.linkedin.com/company/ak-technology-morroco"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-6 text-sm text-slate-600">
          <p>© {new Date().getFullYear()} AK-TECHNOLOGY</p>
          <p className="text-xs text-slate-500">Built with Next.js</p>
        </div>
      </div>
    </footer>
  );
}
