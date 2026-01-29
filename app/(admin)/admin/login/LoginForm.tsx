"use client";

import { useFormState } from "react-dom";
import type { LoginState } from "./actions";
import { loginAction } from "./actions";

const initialState: LoginState = undefined;

export default function LoginForm() {
  const [state, action] = useFormState(loginAction, initialState);

  return (
    <form action={action} className="space-y-4">
      <div className="grid gap-1">
        <label className="text-xs font-medium text-slate-700" htmlFor="password">
          Admin password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
        />
      </div>

      <button className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-brand-500 px-4 text-sm font-medium text-white hover:bg-brand-700">
        Sign in
      </button>

      {state?.error ? <p className="text-sm font-medium text-red-700">{state.error}</p> : null}
    </form>
  );
}

