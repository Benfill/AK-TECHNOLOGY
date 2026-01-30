export default function InlineAlert({
  variant,
  title,
  message
}: {
  variant: "success" | "error" | "info";
  title: string;
  message?: string;
}) {
  const styles =
    variant === "success"
      ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-100"
      : variant === "error"
        ? "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-100"
        : "border-slate-200 bg-slate-50 text-slate-900 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-100";

  const dot =
    variant === "success"
      ? "bg-emerald-500"
      : variant === "error"
        ? "bg-rose-500"
        : "bg-slate-500";

  return (
    <div className={`rounded-2xl border p-3 ${styles}`}>
      <div className="flex items-start gap-3">
        <span className={`mt-1 h-2.5 w-2.5 flex-none rounded-full ${dot}`} />
        <div className="min-w-0">
          <p className="text-sm font-semibold">{title}</p>
          {message ? <p className="mt-1 text-sm opacity-80">{message}</p> : null}
        </div>
      </div>
    </div>
  );
}
