"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/slug";
import { createProduct } from "@/lib/products";

export type CreateProductState = { error?: string } | undefined;

const CreateProductSchema = z.object({
  name: z.string().min(2).max(120),
  slug: z.string().max(160).optional(),
  shortDescription: z.string().min(10).max(240),
  description: z.string().min(10).max(5000),
  imageUrl: z.string().url().max(500).optional().or(z.literal(""))
});

export async function createProductAction(_prevState: CreateProductState, formData: FormData) {
  requireAdmin();

  const data = {
    name: String(formData.get("name") ?? ""),
    slug: String(formData.get("slug") ?? ""),
    shortDescription: String(formData.get("shortDescription") ?? ""),
    description: String(formData.get("description") ?? ""),
    imageUrl: String(formData.get("imageUrl") ?? "")
  };

  const parsed = CreateProductSchema.safeParse(data);
  if (!parsed.success) return { error: "Please fill all required fields correctly." };

  const base = slugify(parsed.data.slug?.length ? parsed.data.slug : parsed.data.name);
  const finalSlug = base.length ? base : "product";

  await createProduct({
    name: parsed.data.name,
    slug: finalSlug,
    shortDescription: parsed.data.shortDescription,
    description: parsed.data.description,
    imageUrl: parsed.data.imageUrl ? parsed.data.imageUrl : null
  });

  redirect("/admin/products");
}
