"use client";

import { useFormState } from "react-dom";
import type { UserActionState } from "../actions";
import { createUserAction } from "../actions";

const initial: UserActionState = undefined;

export default function NewUserForm() {
  const [state, action] = useFormState(createUserAction, initial);

  return (
    <form action={action} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
          />
        </div>
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700" htmlFor="displayName">
            Display name (optional)
          </label>
          <input
            id="displayName"
            name="displayName"
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
          />
        </div>
      </div>

      <div className="grid gap-1">
        <label className="text-xs font-medium text-slate-700" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
        />
        <p className="text-xs text-slate-500">Minimum 8 characters.</p>
      </div>

      <label className="flex items-center gap-3 text-sm text-slate-700">
        <input type="checkbox" name="makeAdmin" className="h-4 w-4 rounded border-slate-300" />
        Make this user an admin
      </label>

      <button className="inline-flex h-11 items-center justify-center rounded-xl bg-brand-500 px-5 text-sm font-medium text-white hover:bg-brand-700">
        Create user
      </button>

      {state?.error ? <p className="text-sm font-medium text-red-700">{state.error}</p> : null}
    </form>
  );
}

