"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/slug";
import { createProduct, deleteProduct, updateProduct } from "@/lib/products";

export type CreateProductState = { error?: string } | undefined;

const CreateProductSchema = z.object({
  name: z.string().min(2).max(120),
  slug: z.string().max(160).optional(),
  category: z.string().min(1).max(60),
  quantity: z.coerce.number().int().min(0).max(1_000_000),
  price: z
    .preprocess((v) => (typeof v === "string" && v.trim() === "" ? undefined : v), z.coerce.number().min(0))
    .optional(),
  shortDescription: z.string().min(3).max(240),
  description: z.string().min(10).max(5000),
  imageUrl: z.string().url().max(500).optional().or(z.literal(""))
});

const UpdateProductSchema = CreateProductSchema.extend({
  id: z.string().min(1)
});

function labelForPath(path: (string | number)[]) {
  const key = path.join(".");
  const map: Record<string, string> = {
    name: "Name",
    slug: "Slug",
    category: "Category",
    quantity: "Quantity",
    price: "Price",
    shortDescription: "Short description",
    description: "Description",
    imageUrl: "Image URL"
  };
  return map[key] ?? key;
}

export async function createProductAction(_prevState: CreateProductState, formData: FormData) {
  await requireAdmin();

  const data = {
    name: String(formData.get("name") ?? ""),
    slug: String(formData.get("slug") ?? ""),
    category: String(formData.get("category") ?? ""),
    quantity: formData.get("quantity"),
    price: formData.get("price"),
    shortDescription: String(formData.get("shortDescription") ?? ""),
    description: String(formData.get("description") ?? ""),
    imageUrl: String(formData.get("imageUrl") ?? "")
  };

  const parsed = CreateProductSchema.safeParse(data);
  if (!parsed.success) {
    const msg = parsed.error.issues
      .slice(0, 3)
      .map((i) => `${labelForPath(i.path)}: ${i.message}`)
      .join(" • ");
    return { error: msg.length ? msg : "Please fill all required fields correctly." };
  }

  const base = slugify(parsed.data.slug?.length ? parsed.data.slug : parsed.data.name);
  const finalSlug = base.length ? base : "product";

  try {
    await createProduct({
      name: parsed.data.name,
      slug: finalSlug,
      category: parsed.data.category.trim(),
      quantity: parsed.data.quantity,
      price: parsed.data.price ?? null,
      shortDescription: parsed.data.shortDescription,
      description: parsed.data.description,
      imageUrl: parsed.data.imageUrl ? parsed.data.imageUrl : null
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create product.";
    return { error: message };
  }

  redirect("/admin/products");
}

export async function updateProductAction(_prevState: CreateProductState, formData: FormData) {
  await requireAdmin();

  const data = {
    id: String(formData.get("id") ?? ""),
    name: String(formData.get("name") ?? ""),
    slug: String(formData.get("slug") ?? ""),
    category: String(formData.get("category") ?? ""),
    quantity: formData.get("quantity"),
    price: formData.get("price"),
    shortDescription: String(formData.get("shortDescription") ?? ""),
    description: String(formData.get("description") ?? ""),
    imageUrl: String(formData.get("imageUrl") ?? "")
  };

  const parsed = UpdateProductSchema.safeParse(data);
  if (!parsed.success) {
    const msg = parsed.error.issues
      .slice(0, 3)
      .map((i) => `${labelForPath(i.path)}: ${i.message}`)
      .join(" • ");
    return { error: msg.length ? msg : "Please fill all required fields correctly." };
  }

  const base = slugify(parsed.data.slug?.length ? parsed.data.slug : parsed.data.name);
  const finalSlug = base.length ? base : "product";

  try {
    await updateProduct({
      id: parsed.data.id,
      name: parsed.data.name,
      slug: finalSlug,
      category: parsed.data.category.trim(),
      quantity: parsed.data.quantity,
      price: parsed.data.price ?? null,
      shortDescription: parsed.data.shortDescription,
      description: parsed.data.description,
      imageUrl: parsed.data.imageUrl ? parsed.data.imageUrl : null
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update product.";
    return { error: message };
  }

  redirect("/admin/products");
}

export async function deleteProductAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await deleteProduct(id);
  redirect("/admin/products");
}
