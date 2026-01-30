import { unstable_noStore as noStore } from "next/cache";
import AdminShell from "@/components/admin/AdminShell";
import { getAllLeadsSafe, type LeadStatus } from "@/lib/leads";
import StatusSelect from "@/components/admin/StatusSelect";
import Link from "next/link";

export const dynamic = "force-dynamic";

const STATUS_OPTIONS: { value: LeadStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "in_progress", label: "In progress" },
  { value: "quoted", label: "Quoted" },
  { value: "won", label: "Won" },
  { value: "lost", label: "Lost" },
  { value: "closed", label: "Closed" }
];

export default async function AdminLeadsPage() {
  noStore();
  const { leads, error } = await getAllLeadsSafe();

  return (
    <AdminShell title="Leads" subtitle="Quote requests from product pages.">
      {error ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-100">
          Leads failed to load from Google Sheets. {error}
        </div>
      ) : null}

      {leads.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          No leads yet.
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="overflow-x-auto">
            <table className="min-w-[980px] w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold text-slate-600 dark:bg-slate-950 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Company</th>
                  <th className="px-4 py-3">Created</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((l) => (
                  <tr key={l.id} className="border-t border-slate-200 dark:border-slate-800">
                    <td className="px-4 py-3">
                      <div className="flex flex-col">
                        <Link className="font-semibold text-slate-900 hover:text-brand-700 dark:text-slate-50 dark:hover:text-brand-100" href={`/products/${l.productSlug}`} target="_blank">
                          {l.productName}
                        </Link>
                        <span className="text-xs text-slate-500 dark:text-slate-400">{l.productSlug}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-50">{l.name}</td>
                    <td className="px-4 py-3">
                      <a className="text-slate-700 hover:text-brand-700 dark:text-slate-200 dark:hover:text-brand-100" href={`mailto:${l.email}`}>
                        {l.email}
                      </a>
                    </td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{l.phone ?? "—"}</td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{l.company ?? "—"}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{l.createdAt ? new Date(l.createdAt).toLocaleString() : "—"}</td>
                    <td className="px-4 py-3">
                      <StatusSelect
                        value={l.status}
                        options={STATUS_OPTIONS}
                        endpoint={`/api/admin/leads/${encodeURIComponent(l.id)}/status`}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
