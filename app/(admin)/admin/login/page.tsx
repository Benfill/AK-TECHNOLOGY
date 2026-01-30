import { getAuthMode, isAdmin } from "@/lib/auth";
import AuthCard from "@/components/auth/AuthCard";
import FirebaseAuthForm from "@/components/auth/FirebaseAuthForm";
import Image from "next/image";
import Link from "next/link";
import LoginForm from "./LoginForm";
import { redirect } from "next/navigation";

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect("/admin/dashboard");

  const mode = getAuthMode();
  if (mode === "firebase") {
    return (
      <AuthCard
        title="Admin"
        subtitle="Sign in to manage products, services, categories and users."
        footer={
          <div className="flex items-center justify-between text-sm">
            <p className="text-xs text-slate-500 dark:text-slate-400">Need access? Ask an admin to invite you.</p>
            <Link className="font-semibold text-slate-700 hover:text-brand-700 dark:text-slate-200 dark:hover:text-brand-100" href="/">
              Back to site
            </Link>
          </div>
        }
      >
        <FirebaseAuthForm mode="signin" audience="admin" />
      </AuthCard>
    );
  }

  return (
    <main className="mx-auto max-w-md px-6 py-14">
      <Link href="/" className="inline-flex items-center gap-3">
        <Image
          src="/logo.png"
          alt="AK-TECHNOLOGY"
          width={140}
          height={48}
          priority
          className="dark:invert dark:brightness-0 dark:contrast-200"
        />
      </Link>

      <h1 className="mt-6 text-2xl font-semibold text-slate-900 dark:text-slate-50">Admin</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Sign in to manage products.</p>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <LoginForm mode={mode} />
      </div>
    </main>
  );
}
