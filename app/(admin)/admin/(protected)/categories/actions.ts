"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { createCategory, deleteCategory, updateCategory } from "@/lib/categories";
import { slugify } from "@/lib/slug";

export type CreateCategoryState = { error?: string } | undefined;

const Schema = z.object({
  name: z.string().min(2).max(80),
  slug: z.string().max(120).optional(),
  kind: z.enum(["product", "service", "both"]),
  description: z.string().max(200).optional()
});

const UpdateSchema = Schema.extend({ id: z.string().min(1) });

export async function createCategoryAction(_prev: CreateCategoryState, formData: FormData) {
  await requireAdmin();

  const parsed = Schema.safeParse({
    name: String(formData.get("name") ?? ""),
    slug: String(formData.get("slug") ?? ""),
    kind: String(formData.get("kind") ?? ""),
    description: String(formData.get("description") ?? "")
  });

  if (!parsed.success) return { error: "Please fill category fields correctly." };

  const slugBase = slugify(parsed.data.slug?.length ? parsed.data.slug : parsed.data.name);

  try {
    await createCategory({
      name: parsed.data.name.trim(),
      slug: slugBase,
      kind: parsed.data.kind,
      description: parsed.data.description?.trim().length ? parsed.data.description.trim() : null
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create category.";
    return { error: message };
  }

  redirect("/admin/categories");
}

export async function updateCategoryAction(_prev: CreateCategoryState, formData: FormData) {
  await requireAdmin();

  const parsed = UpdateSchema.safeParse({
    id: String(formData.get("id") ?? ""),
    name: String(formData.get("name") ?? ""),
    slug: String(formData.get("slug") ?? ""),
    kind: String(formData.get("kind") ?? ""),
    description: String(formData.get("description") ?? "")
  });

  if (!parsed.success) return { error: "Please fill category fields correctly." };

  const slugBase = slugify(parsed.data.slug?.length ? parsed.data.slug : parsed.data.name) || "category";

  try {
    await updateCategory({
      id: parsed.data.id,
      name: parsed.data.name.trim(),
      slug: slugBase,
      kind: parsed.data.kind,
      description: parsed.data.description?.trim().length ? parsed.data.description.trim() : null
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update category.";
    return { error: message };
  }

  redirect("/admin/categories");
}

export async function deleteCategoryAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await deleteCategory(id);
  redirect("/admin/categories");
}
