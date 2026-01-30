import Link from "next/link";
import NewUserForm from "./userForm";
import AdminShell from "@/components/admin/AdminShell";

export default function NewUserPage() {
  return (
    <AdminShell
      title="New user"
      subtitle="Create a user and optionally grant admin claim."
      actions={
        <Link
          href="/admin/users"
          className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
        >
          Back
        </Link>
      }
    >
      <div className="rounded-3xl border border-slate-200 bg-white/85 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <NewUserForm />
      </div>
    </AdminShell>
  );
}
