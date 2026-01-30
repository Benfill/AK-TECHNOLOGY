export default function Loading() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="h-8 w-40 rounded-xl bg-slate-200 dark:bg-slate-800" />
      <div className="mt-3 h-4 w-[min(360px,100%)] rounded-xl bg-slate-200 dark:bg-slate-800" />
      <div className="mt-8 flex flex-wrap gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-9 w-28 rounded-xl bg-slate-200 dark:bg-slate-800" />
        ))}
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="h-40 w-full bg-slate-200 dark:bg-slate-800" />
            <div className="p-5">
              <div className="h-4 w-2/3 rounded-xl bg-slate-200 dark:bg-slate-800" />
              <div className="mt-3 h-4 w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
              <div className="mt-2 h-4 w-5/6 rounded-xl bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
