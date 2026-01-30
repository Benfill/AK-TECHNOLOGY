"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { firebaseClientEnabled, getFirebaseAuth } from "@/lib/firebaseClient";
import AuthCard from "@/components/auth/AuthCard";
import FirebaseAuthForm from "@/components/auth/FirebaseAuthForm";
import { useLang } from "@/components/i18n/useLang";

export default function AccountPage() {
  const { lang } = useLang();
  const [email, setEmail] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const auth = getFirebaseAuth();
    const unsub = onAuthStateChanged(auth, (u) => {
      setEmail(u?.email ?? null);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function checkAdmin() {
      try {
        if (!firebaseClientEnabled()) return;
        const auth = getFirebaseAuth();
        const u = auth.currentUser;
        if (!u) return;
        const idToken = await u.getIdToken();
        const res = await fetch("/api/admin/session", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ idToken })
        });
        if (!cancelled && res.ok) setIsAdmin(true);
      } catch {
        // ignore
      }
    }
    if (email) checkAdmin();
    return () => {
      cancelled = true;
    };
  }, [email]);

  async function logout() {
    await signOut(getFirebaseAuth());
    window.location.href = "/";
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-14">
        <div className="h-7 w-40 rounded-xl bg-slate-200 dark:bg-slate-800" />
        <div className="mt-4 h-4 w-64 rounded-xl bg-slate-200 dark:bg-slate-800" />
      </main>
    );
  }

  if (!email) {
    return (
      <AuthCard
        title={lang === "fr" ? "Compte" : "Account"}
        subtitle={lang === "fr" ? "Connectez-vous pour accéder à votre espace." : "Sign in to access your account."}
        footer={
          <div className="flex items-center justify-between text-sm">
            <p className="text-xs text-slate-500">
              {lang === "fr" ? "Vous pouvez aussi vous connecter avec Google." : "You can also sign in with Google."}
            </p>
            <Link className="font-semibold text-slate-700 hover:text-brand-700" href="/">
              {lang === "fr" ? "Retour au site" : "Back to site"}
            </Link>
          </div>
        }
      >
        <FirebaseAuthForm mode="signin" audience="client" />
      </AuthCard>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-14">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-50">{lang === "fr" ? "Compte" : "Account"}</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          {lang === "fr" ? "Connecté en tant que" : "Signed in as"}{" "}
          <span className="font-semibold">{email}</span>.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Link
            href="/products"
            className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm font-semibold text-slate-900 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-50 dark:hover:border-slate-700"
          >
            {lang === "fr" ? "Voir les produits →" : "Browse products →"}
          </Link>
          <Link
            href="/services"
            className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm font-semibold text-slate-900 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-50 dark:hover:border-slate-700"
          >
            {lang === "fr" ? "Voir les services →" : "Browse services →"}
          </Link>
          {isAdmin ? (
            <Link
              href="/admin/dashboard"
              className="rounded-2xl border border-brand-200 bg-brand-50 p-5 text-sm font-semibold text-brand-800 hover:border-brand-300 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-100"
            >
              Dashboard →
            </Link>
          ) : null}
        </div>

        <button
          type="button"
          onClick={logout}
          className="mt-6 inline-flex h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
        >
          {lang === "fr" ? "Se déconnecter" : "Sign out"}
        </button>
      </div>
    </main>
  );
}
