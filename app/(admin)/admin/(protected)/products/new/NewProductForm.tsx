"use client";

import { useFormState } from "react-dom";
import type { CreateProductState } from "../actions";
import { createProductAction } from "../actions";

const initialState: CreateProductState = undefined;

export default function NewProductForm({ categories }: { categories: string[] }) {
  const [state, action] = useFormState(createProductAction, initialState);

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
            placeholder="e.g. Fortinet FortiGate 60F"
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
            placeholder="fortigate-60f"
          />
        </div>
      </div>

      <div className="grid gap-1">
        <label className="text-xs font-medium text-slate-700" htmlFor="category">
          Category (optional)
        </label>
        <select
          id="category"
          name="category"
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
          defaultValue=""
        >
          <option value="">—</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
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
          placeholder="1–2 lines: what it is + why it matters."
        />
        <p className="text-xs text-slate-500">Minimum 3 characters.</p>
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
          placeholder="Shorter and clear. One idea per line."
        />
        <p className="text-xs text-slate-500">Minimum 10 characters.</p>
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
        Create product
      </button>

      {state?.error ? <p className="text-sm font-medium text-red-700">{state.error}</p> : null}
    </form>
  );
}
