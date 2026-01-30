import { unstable_noStore as noStore } from "next/cache";
import AdminShell from "@/components/admin/AdminShell";
import { getAllContactsSafe, type ContactStatus } from "@/lib/contacts";
import StatusSelect from "@/components/admin/StatusSelect";

export const dynamic = "force-dynamic";

const STATUS_OPTIONS: { value: ContactStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "in_progress", label: "In progress" },
  { value: "closed", label: "Closed" }
];

export default async function AdminContactsPage() {
  noStore();
  const { contacts, error } = await getAllContactsSafe();

  return (
    <AdminShell title="Contacts" subtitle="Messages from the contact form and service requests.">
      {error ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-100">
          Contacts failed to load from Google Sheets. {error}
        </div>
      ) : null}

      {contacts.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          No contact messages yet.
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="overflow-x-auto">
            <table className="min-w-[980px] w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold text-slate-600 dark:bg-slate-950 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Message</th>
                  <th className="px-4 py-3">Created</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((c) => (
                  <tr key={c.id} className="border-t border-slate-200 align-top dark:border-slate-800">
                    <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-50">{c.name}</td>
                    <td className="px-4 py-3">
                      <a className="text-slate-700 hover:text-brand-700 dark:text-slate-200 dark:hover:text-brand-100" href={`mailto:${c.email}`}>
                        {c.email}
                      </a>
                    </td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{c.phone ?? "—"}</td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-200">
                      <div className="max-w-[520px] whitespace-pre-line">
                        {c.message}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{c.createdAt ? new Date(c.createdAt).toLocaleString() : "—"}</td>
                    <td className="px-4 py-3">
                      <StatusSelect
                        value={c.status}
                        options={STATUS_OPTIONS}
                        endpoint={`/api/admin/contacts/${encodeURIComponent(c.id)}/status`}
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
