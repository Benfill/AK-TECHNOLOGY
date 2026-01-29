"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { getFirebaseAuth } from "@/lib/firebaseClient";

export default function AccountPage() {
  const [email, setEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const auth = getFirebaseAuth();
    const unsub = onAuthStateChanged(auth, (u) => {
      setEmail(u?.email ?? null);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  async function logout() {
    await signOut(getFirebaseAuth());
    window.location.href = "/";
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-14">
        <div className="h-7 w-40 rounded-xl bg-slate-200" />
        <div className="mt-4 h-4 w-64 rounded-xl bg-slate-200" />
      </main>
    );
  }

  if (!email) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-14">
        <h1 className="text-2xl font-semibold text-slate-900">Account</h1>
        <p className="mt-2 text-sm text-slate-600">You’re not signed in.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/auth/login"
            className="inline-flex h-10 items-center justify-center rounded-xl bg-brand-500 px-4 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Sign in
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-14">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Account</h1>
        <p className="mt-2 text-sm text-slate-600">Signed in as <span className="font-semibold">{email}</span>.</p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Link
            href="/products"
            className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm font-semibold text-slate-900 hover:border-slate-300"
          >
            Browse products →
          </Link>
          <Link
            href="/services"
            className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm font-semibold text-slate-900 hover:border-slate-300"
          >
            Browse services →
          </Link>
        </div>

        <button
          type="button"
          onClick={logout}
          className="mt-6 inline-flex h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:border-slate-400"
        >
          Sign out
        </button>
      </div>
    </main>
  );
}
