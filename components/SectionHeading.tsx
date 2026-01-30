export default function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div>
      {eyebrow ? <p className="text-xs font-semibold text-brand-600 dark:text-brand-200">{eyebrow}</p> : null}
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-300">{description}</p>
      ) : null}
    </div>
  );
}
