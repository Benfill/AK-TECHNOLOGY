"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { createService, deleteService, updateService } from "@/lib/services";
import { slugify } from "@/lib/slug";

export type CreateServiceState = { error?: string } | undefined;

const Schema = z.object({
  name: z.string().min(2).max(120),
  slug: z.string().max(160).optional(),
  category: z.string().max(60).optional(),
  shortDescription: z.string().min(3).max(240),
  description: z.string().min(10).max(5000),
  imageUrl: z.string().url().max(500).optional().or(z.literal(""))
});

const UpdateSchema = Schema.extend({ id: z.string().min(1) });

export async function createServiceAction(_prev: CreateServiceState, formData: FormData) {
  await requireAdmin();

  const parsed = Schema.safeParse({
    name: String(formData.get("name") ?? ""),
    slug: String(formData.get("slug") ?? ""),
    category: String(formData.get("category") ?? ""),
    shortDescription: String(formData.get("shortDescription") ?? ""),
    description: String(formData.get("description") ?? ""),
    imageUrl: String(formData.get("imageUrl") ?? "")
  });

  if (!parsed.success) return { error: "Please fill all required fields correctly." };

  const base = slugify(parsed.data.slug?.length ? parsed.data.slug : parsed.data.name);
  const finalSlug = base.length ? base : "service";

  try {
    await createService({
      name: parsed.data.name,
      slug: finalSlug,
      category: parsed.data.category?.trim().length ? parsed.data.category.trim() : null,
      shortDescription: parsed.data.shortDescription,
      description: parsed.data.description,
      imageUrl: parsed.data.imageUrl ? parsed.data.imageUrl : null
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create service.";
    return { error: message };
  }

  redirect("/admin/services");
}

export async function updateServiceAction(_prev: CreateServiceState, formData: FormData) {
  await requireAdmin();

  const parsed = UpdateSchema.safeParse({
    id: String(formData.get("id") ?? ""),
    name: String(formData.get("name") ?? ""),
    slug: String(formData.get("slug") ?? ""),
    category: String(formData.get("category") ?? ""),
    shortDescription: String(formData.get("shortDescription") ?? ""),
    description: String(formData.get("description") ?? ""),
    imageUrl: String(formData.get("imageUrl") ?? "")
  });

  if (!parsed.success) return { error: "Please fill all required fields correctly." };

  const base = slugify(parsed.data.slug?.length ? parsed.data.slug : parsed.data.name);
  const finalSlug = base.length ? base : "service";

  try {
    await updateService({
      id: parsed.data.id,
      name: parsed.data.name,
      slug: finalSlug,
      category: parsed.data.category?.trim().length ? parsed.data.category.trim() : null,
      shortDescription: parsed.data.shortDescription,
      description: parsed.data.description,
      imageUrl: parsed.data.imageUrl ? parsed.data.imageUrl : null
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update service.";
    return { error: message };
  }

  redirect("/admin/services");
}

export async function deleteServiceAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await deleteService(id);
  redirect("/admin/services");
}
