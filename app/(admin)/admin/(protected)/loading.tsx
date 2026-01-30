import AdminShell from "@/components/admin/AdminShell";

function Skeleton({ className }: { className: string }) {
  return <div className={["animate-pulse rounded-2xl bg-slate-200/70 dark:bg-slate-800/60", className].join(" ")} />;
}

export default function Loading() {
  return (
    <AdminShell title="Loading…" subtitle="Fetching data from Google Sheets.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Skeleton className="h-72" />
        <Skeleton className="h-72" />
      </div>
    </AdminShell>
  );
}

