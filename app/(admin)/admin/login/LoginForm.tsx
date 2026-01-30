"use client";

import { useState } from "react";
import { useFormState } from "react-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import type { LoginState } from "./actions";
import { loginAction } from "./actions";
import { firebaseClientEnabled, getFirebaseAuth } from "@/lib/firebaseClient";

const initialState: LoginState = undefined;

export default function LoginForm({ mode }: { mode: "password" | "firebase" }) {
  const [state, action] = useFormState(loginAction, initialState);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firebaseState, setFirebaseState] = useState<"idle" | "loading" | "error">("idle");
  const [firebaseError, setFirebaseError] = useState<string | null>(null);

  async function firebaseLogin() {
    setFirebaseState("loading");
    setFirebaseError(null);
    try {
      if (!firebaseClientEnabled()) throw new Error("Firebase client is not configured.");
      const auth = getFirebaseAuth();
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const idToken = await cred.user.getIdToken();

      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ idToken })
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Failed to create session.");
      }

      window.location.href = "/admin/dashboard";
    } catch (err) {
      setFirebaseState("error");
      setFirebaseError(err instanceof Error ? err.message : "Login failed.");
    }
  }

  if (mode === "firebase") {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          firebaseLogin();
        }}
        className="space-y-4"
      >
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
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
            name="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>

        <button
          disabled={firebaseState === "loading"}
          className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-brand-500 px-4 text-sm font-medium text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {firebaseState === "loading" ? "Signing in…" : "Sign in"}
        </button>

        {firebaseError ? <p className="text-sm font-medium text-red-700 dark:text-rose-300">{firebaseError}</p> : null}
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Firebase Auth mode. Admin access is controlled by custom claim <span className="font-medium">admin</span>{" "}
          or <span className="font-medium">ADMIN_EMAIL_ALLOWLIST</span>.
        </p>
      </form>
    );
  }

  return (
    <form action={action} className="space-y-4">
      <div className="grid gap-1">
        <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="password">
          Admin password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
        />
      </div>

      <button className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-brand-500 px-4 text-sm font-medium text-white hover:bg-brand-700">
        Sign in
      </button>

      {state?.error ? <p className="text-sm font-medium text-red-700 dark:text-rose-300">{state.error}</p> : null}
    </form>
  );
}
