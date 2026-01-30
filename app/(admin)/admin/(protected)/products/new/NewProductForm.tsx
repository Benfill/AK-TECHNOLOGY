"use client";

import { useFormState } from "react-dom";
import type { CreateProductState } from "../actions";
import { createProductAction } from "../actions";
import SubmitButton from "@/components/ui/SubmitButton";

const initialState: CreateProductState = undefined;

export default function NewProductForm({ categories }: { categories: string[] }) {
  const [state, action] = useFormState(createProductAction, initialState);

  return (
    <form action={action} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
            placeholder="e.g. Fortinet FortiGate 60F"
          />
        </div>
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="slug">
            Slug (optional)
          </label>
          <input
            id="slug"
            name="slug"
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
            placeholder="fortigate-60f"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="quantity">
            Quantity
          </label>
          <input
            id="quantity"
            name="quantity"
            type="number"
            min={0}
            step={1}
            required
            defaultValue={10}
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
          <p className="text-xs text-slate-500 dark:text-slate-400">Stock available for checkout.</p>
        </div>
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="price">
            Price (optional)
          </label>
          <input
            id="price"
            name="price"
            inputMode="decimal"
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
            placeholder="e.g. 1999.00"
          />
          <p className="text-xs text-slate-500 dark:text-slate-400">Used for revenue analytics.</p>
        </div>
      </div>

      <div className="grid gap-1">
        <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="category">
          Category
        </label>
        <select
          id="category"
          name="category"
          required
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          defaultValue=""
        >
          <option value="" disabled>
            Select a category
          </option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-1">
        <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="shortDescription">
          Short description
        </label>
        <input
          id="shortDescription"
          name="shortDescription"
          required
          minLength={3}
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
          placeholder="1–2 lines: what it is + why it matters."
        />
        <p className="text-xs text-slate-500 dark:text-slate-400">Minimum 3 characters.</p>
      </div>

      <div className="grid gap-1">
        <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={8}
          required
          minLength={10}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
          placeholder="Shorter and clear. One idea per line."
        />
        <p className="text-xs text-slate-500 dark:text-slate-400">Minimum 10 characters.</p>
      </div>

      <div className="grid gap-1">
        <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="imageUrl">
          Image URL (optional)
        </label>
        <input
          id="imageUrl"
          name="imageUrl"
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
          placeholder="https://..."
        />
      </div>

      <SubmitButton pendingText="Creating…">Create product</SubmitButton>

      {state?.error ? <p className="text-sm font-medium text-red-700 dark:text-rose-300">{state.error}</p> : null}
    </form>
  );
}
