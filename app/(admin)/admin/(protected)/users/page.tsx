import Link from "next/link";
import { unstable_noStore as noStore } from "next/cache";
import { getAdminAuth } from "@/lib/firebaseAdmin";
import { requireAdmin } from "@/lib/auth";
import { setAdminClaimAction, setDisabledAction } from "./actions";
import AdminShell from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  noStore();
  await requireAdmin();

  const auth = getAdminAuth();
  const list = await auth.listUsers(200);

  return (
    <AdminShell
      title="Users"
      subtitle="Firebase Auth users with admin access."
      actions={
        <Link
          href="/admin/users/new"
          className="inline-flex h-10 items-center justify-center rounded-xl bg-brand-500 px-4 text-sm font-medium text-white hover:bg-brand-700"
        >
          Add user
        </Link>
      }
    >

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-12 gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
          <div className="col-span-4">Email</div>
          <div className="col-span-3">UID</div>
          <div className="col-span-2">Admin</div>
          <div className="col-span-1">Disabled</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>

        {list.users.length === 0 ? (
          <div className="p-6 text-sm text-slate-600 dark:text-slate-300">No users found.</div>
        ) : (
          list.users.map((u) => {
            const isAdmin = Boolean((u.customClaims as { admin?: boolean } | undefined)?.admin);
            return (
              <div
                key={u.uid}
                className="grid grid-cols-12 gap-3 border-b border-slate-100 px-5 py-4 text-sm last:border-b-0 dark:border-slate-800"
              >
                <div className="col-span-4 truncate">
                  <p className="font-medium text-slate-900 dark:text-slate-50">{u.email ?? "—"}</p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{u.displayName ?? ""}</p>
                </div>
                <div className="col-span-3 truncate font-mono text-xs text-slate-600 dark:text-slate-300">{u.uid}</div>
                <div className="col-span-2">
                  <span
                    className={[
                      "inline-flex rounded-full px-2 py-1 text-xs font-semibold",
                      isAdmin
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200"
                        : "bg-slate-100 text-slate-700 dark:bg-slate-950 dark:text-slate-200"
                    ].join(" ")}
                  >
                    {isAdmin ? "admin" : "user"}
                  </span>
                </div>
                <div className="col-span-1">
                  <span
                    className={[
                      "inline-flex rounded-full px-2 py-1 text-xs font-semibold",
                      u.disabled
                        ? "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-200"
                        : "bg-slate-100 text-slate-700 dark:bg-slate-950 dark:text-slate-200"
                    ].join(" ")}
                  >
                    {u.disabled ? "yes" : "no"}
                  </span>
                </div>
                <div className="col-span-2 flex justify-end gap-2">
                  <form action={setAdminClaimAction}>
                    <input type="hidden" name="uid" value={u.uid} />
                    <input type="hidden" name="value" value={isAdmin ? "false" : "true"} />
                    <button className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600">
                      {isAdmin ? "Remove admin" : "Make admin"}
                    </button>
                  </form>
                  <form action={setDisabledAction}>
                    <input type="hidden" name="uid" value={u.uid} />
                    <input type="hidden" name="value" value={u.disabled ? "false" : "true"} />
                    <button className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600">
                      {u.disabled ? "Enable" : "Disable"}
                    </button>
                  </form>
                </div>
              </div>
            );
          })
        )}
      </div>
    </AdminShell>
  );
}
