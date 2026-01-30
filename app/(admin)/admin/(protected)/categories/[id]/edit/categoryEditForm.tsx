"use client";

import { useFormState } from "react-dom";
import type { Category } from "@/lib/categories";
import type { CreateCategoryState } from "../../actions";
import { updateCategoryAction } from "../../actions";
import SubmitButton from "@/components/ui/SubmitButton";

const initial: CreateCategoryState = undefined;

export default function CategoryEditForm({ category }: { category: Category }) {
  const [state, action] = useFormState(updateCategoryAction, initial);

  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="id" value={category.id} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            defaultValue={category.name}
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="slug">
            Slug (optional)
          </label>
          <input
            id="slug"
            name="slug"
            defaultValue={category.slug}
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
      </div>

      <div className="grid gap-1">
        <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="kind">
          Applies to
        </label>
        <select
          id="kind"
          name="kind"
          required
          defaultValue={category.kind}
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        >
          <option value="product">Products</option>
          <option value="service">Services</option>
          <option value="both">Both</option>
        </select>
      </div>

      <div className="grid gap-1">
        <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="description">
          Description (optional)
        </label>
        <input
          id="description"
          name="description"
          defaultValue={category.description ?? ""}
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        />
      </div>

      <SubmitButton pendingText="Saving…">Save changes</SubmitButton>

      {state?.error ? <p className="text-sm font-medium text-red-700 dark:text-rose-300">{state.error}</p> : null}
    </form>
  );
}
