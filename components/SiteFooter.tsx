export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-8 text-sm text-slate-600">
        <p>© {new Date().getFullYear()} AK-TECHNOLOGY</p>
        <div className="flex items-center gap-4">
          <a className="hover:text-slate-900" href="mailto:contact@aktechnology.ma">
            contact@aktechnology.ma
          </a>
          <a className="hover:text-slate-900" href="tel:0539997272">
            05 39 99 72 72
          </a>
        </div>
      </div>
    </footer>
  );
}

