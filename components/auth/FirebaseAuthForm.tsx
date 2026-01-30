"use client";

import { useState } from "react";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup
} from "firebase/auth";
import { firebaseClientEnabled, getFirebaseAuth } from "@/lib/firebaseClient";

type Mode = "signin" | "signup";
type Audience = "admin" | "client";

export default function FirebaseAuthForm({
  mode,
  audience
}: {
  mode: Mode;
  audience: Audience;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function afterLogin(idToken: string) {
    if (audience === "admin") {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ idToken })
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Not allowed.");
      }
      window.location.href = "/admin/dashboard";
      return;
    }

    // client
    window.location.href = "/account";
  }

  async function doEmailPassword() {
    setStatus("loading");
    setError(null);
    try {
      if (!firebaseClientEnabled()) throw new Error("Firebase client is not configured.");
      const auth = getFirebaseAuth();
      const cred =
        mode === "signup"
          ? await createUserWithEmailAndPassword(auth, email, password)
          : await signInWithEmailAndPassword(auth, email, password);

      const idToken = await cred.user.getIdToken();
      await afterLogin(idToken);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Authentication failed.");
    }
  }

  async function doGoogle() {
    setStatus("loading");
    setError(null);
    try {
      if (!firebaseClientEnabled()) throw new Error("Firebase client is not configured.");
      const auth = getFirebaseAuth();
      const provider = new GoogleAuthProvider();
      const cred = await signInWithPopup(auth, provider);
      const idToken = await cred.user.getIdToken();
      await afterLogin(idToken);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Google sign-in failed.");
    }
  }

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={doGoogle}
        disabled={status === "loading"}
        className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:border-slate-400 disabled:cursor-not-allowed disabled:opacity-70 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-600"
      >
        Continue with Google
      </button>

      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">or</span>
        <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
      </div>

      <form
        className="grid gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          doEmailPassword();
        }}
      >
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
          <p className="text-xs text-slate-500 dark:text-slate-400">Minimum 8 characters.</p>
        </div>

        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-brand-500 px-4 text-sm font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "loading" ? "Please wait…" : mode === "signup" ? "Create account" : "Sign in"}
        </button>
      </form>

      {error ? <p className="text-sm font-medium text-red-700 dark:text-rose-300">{error}</p> : null}

      {audience === "admin" ? (
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Admin access requires custom claim <span className="font-medium">admin</span> or email in{" "}
          <span className="font-medium">ADMIN_EMAIL_ALLOWLIST</span>.
        </p>
      ) : null}
    </div>
  );
}
