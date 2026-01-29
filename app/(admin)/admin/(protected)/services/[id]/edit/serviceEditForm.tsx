"use client";

import { useFormState } from "react-dom";
import type { Service } from "@/lib/services";
import type { CreateServiceState } from "../../actions";
import { updateServiceAction } from "../../actions";

const initial: CreateServiceState = undefined;

export default function ServiceEditForm({
  service,
  categories
}: {
  service: Service;
  categories: string[];
}) {
  const [state, action] = useFormState(updateServiceAction, initial);

  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="id" value={service.id} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            defaultValue={service.name}
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
          />
        </div>
        <div className="grid gap-1">
          <label className="text-xs font-medium text-slate-700" htmlFor="slug">
            Slug (optional)
          </label>
          <input
            id="slug"
            name="slug"
            defaultValue={service.slug}
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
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
          defaultValue={service.category ?? ""}
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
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
          defaultValue={service.shortDescription}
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
          defaultValue={service.description}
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
          defaultValue={service.imageUrl ?? ""}
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
          placeholder="https://..."
        />
      </div>

      <button className="inline-flex h-11 items-center justify-center rounded-xl bg-brand-500 px-5 text-sm font-semibold text-white hover:bg-brand-700">
        Save changes
      </button>

      {state?.error ? <p className="text-sm font-medium text-red-700">{state.error}</p> : null}
    </form>
  );
}

