export default function Loading() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="grid gap-8 lg:grid-cols-5">
        <section className="lg:col-span-3">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="p-6">
              <div className="h-7 w-2/3 rounded-xl bg-slate-200 dark:bg-slate-800" />
              <div className="mt-3 h-4 w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
              <div className="mt-2 h-4 w-5/6 rounded-xl bg-slate-200 dark:bg-slate-800" />
            </div>
            <div className="h-64 w-full border-t border-slate-200 bg-slate-200 dark:border-slate-800 dark:bg-slate-800" />
          </div>
        </section>
        <aside className="lg:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="h-5 w-40 rounded-xl bg-slate-200 dark:bg-slate-800" />
            <div className="mt-3 h-4 w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
            <div className="mt-6 grid gap-3">
              <div className="h-11 rounded-xl bg-slate-200 dark:bg-slate-800" />
              <div className="h-11 rounded-xl bg-slate-200 dark:bg-slate-800" />
              <div className="h-11 rounded-xl bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
