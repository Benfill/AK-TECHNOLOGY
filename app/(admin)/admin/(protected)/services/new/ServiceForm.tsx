"use client";

import { useFormState } from "react-dom";
import type { CreateServiceState } from "../actions";
import { createServiceAction } from "../actions";

const initial: CreateServiceState = undefined;

export default function ServiceForm({ categories }: { categories: string[] }) {
  const [state, action] = useFormState(createServiceAction, initial);

  return (
    <form action={action} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
            placeholder="e.g. Network installation"
          />
        </div>
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700" htmlFor="slug">
            Slug (optional)
          </label>
          <input
            id="slug"
            name="slug"
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
            placeholder="network-installation"
          />
        </div>
      </div>

      <div className="grid gap-1">
        <label className="text-xs font-medium text-slate-700" htmlFor="category">
          Category (optional)
        </label>
        <input
          id="category"
          name="category"
          list="service-categories"
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
          placeholder="e.g. IT Services"
        />
        <datalist id="service-categories">
          {categories.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
      </div>

      <div className="grid gap-1">
        <label className="text-xs font-medium text-slate-700" htmlFor="shortDescription">
          Short description
        </label>
        <input
          id="shortDescription"
          name="shortDescription"
          required
          minLength={3}
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
        />
      </div>

      <div className="grid gap-1">
        <label className="text-xs font-medium text-slate-700" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={8}
          required
          minLength={10}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
        />
      </div>

      <div className="grid gap-1">
        <label className="text-xs font-medium text-slate-700" htmlFor="imageUrl">
          Image URL (optional)
        </label>
        <input
          id="imageUrl"
          name="imageUrl"
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
          placeholder="https://..."
        />
      </div>

      <button className="inline-flex h-11 items-center justify-center rounded-xl bg-brand-500 px-5 text-sm font-medium text-white hover:bg-brand-700">
        Create service
      </button>

      {state?.error ? <p className="text-sm font-medium text-red-700">{state.error}</p> : null}
    </form>
  );
}
