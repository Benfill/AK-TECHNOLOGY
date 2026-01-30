"use client";

import { useFormState } from "react-dom";
import type { Product } from "@/lib/products";
import type { CreateProductState } from "../../actions";
import { updateProductAction } from "../../actions";
import SubmitButton from "@/components/ui/SubmitButton";

const initial: CreateProductState = undefined;

export default function ProductEditForm({
  product,
  categories
}: {
  product: Product;
  categories: string[];
}) {
  const [state, action] = useFormState(updateProductAction, initial);

  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="id" value={product.id} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            defaultValue={product.name}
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
            defaultValue={product.slug}
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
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
            defaultValue={product.quantity}
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="price">
            Price (optional)
          </label>
          <input
            id="price"
            name="price"
            inputMode="decimal"
            defaultValue={product.price ?? ""}
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            placeholder="e.g. 1999.00"
          />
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
          defaultValue={product.category ?? ""}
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
          defaultValue={product.shortDescription}
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        />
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
          defaultValue={product.description}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        />
      </div>

      <div className="grid gap-1">
        <label className="text-xs font-medium text-slate-700 dark:text-slate-200" htmlFor="imageUrl">
          Image URL (optional)
        </label>
        <input
          id="imageUrl"
          name="imageUrl"
          defaultValue={product.imageUrl ?? ""}
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          placeholder="https://..."
        />
      </div>

      <SubmitButton pendingText="Saving…">Save changes</SubmitButton>

      {state?.error ? <p className="text-sm font-medium text-red-700 dark:text-rose-300">{state.error}</p> : null}
    </form>
  );
}
