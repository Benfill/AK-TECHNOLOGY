import crypto from "crypto";
import { unstable_noStore as noStore } from "next/cache";
import { appendSheet, deleteSheetRow, readSheet, writeSheet } from "@/lib/sheets";
import { slugify } from "@/lib/slug";

export type CategoryKind = "product" | "service" | "both";

export type Category = {
  id: string;
  slug: string;
  name: string;
  kind: CategoryKind;
  description: string | null;
  createdAt: string;
  updatedAt: string;
};

function asString(v: unknown) {
  if (v === null || v === undefined) return "";
  return String(v);
}

function nowIso() {
  return new Date().toISOString();
}

function parseKind(v: unknown): CategoryKind {
  const s = asString(v).trim().toLowerCase();
  if (s === "product" || s === "service" || s === "both") return s;
  return "product";
}

function parseCategories(values: unknown[][]): Category[] {
  if (!values.length) return [];
  const header = (values[0] ?? []).map((v) => asString(v).trim().toLowerCase());
  const hasHeader = header.includes("id") && header.includes("name");
  const rows = hasHeader ? values.slice(1) : values;

  const items = rows
    .map((row) => {
      const [id, slug, name, kind, description, createdAt, updatedAt] = row ?? [];
      const c: Category = {
        id: asString(id),
        slug: asString(slug),
        name: asString(name),
        kind: parseKind(kind),
        description: asString(description) || null,
        createdAt: asString(createdAt),
        updatedAt: asString(updatedAt)
      };
      if (!c.id || !c.slug || !c.name) return null;
      return c;
    })
    .filter((c): c is Category => Boolean(c));

  return items;
}

export async function getAllCategories() {
  noStore();
  const values = await readSheet("Categories!A1:G");
  const categories = parseCategories(values);
  return categories.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function getAllCategoriesSafe() {
  try {
    const categories = await getAllCategories();
    return { categories, error: null as string | null };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to load categories.";
    console.error(message);
    return { categories: [] as Category[], error: message };
  }
}

export async function createCategory(input: {
  name: string;
  slug?: string;
  kind: CategoryKind;
  description?: string | null;
}) {
  const id = crypto.randomUUID();
  const createdAt = nowIso();
  const updatedAt = createdAt;

  const baseSlug = slugify(input.slug?.length ? input.slug : input.name) || "category";
  const existing = await readSheet("Categories!B2:B");
  const slugs = new Set(existing.map((r) => asString(r?.[0])).filter(Boolean));
  let candidate = baseSlug;
  let i = 2;
  while (slugs.has(candidate)) candidate = `${baseSlug}-${i++}`;

  await appendSheet("Categories!A1:G", [
    [id, candidate, input.name, input.kind, input.description ?? "", createdAt, updatedAt]
  ]);

  return {
    id,
    slug: candidate,
    name: input.name,
    kind: input.kind,
    description: input.description ?? null,
    createdAt,
    updatedAt
  } satisfies Category;
}

async function findCategoryRowById(id: string) {
  const values = await readSheet("Categories!A2:A");
  const idx = values.findIndex((r) => asString(r?.[0]) === id);
  if (idx === -1) return null;
  return idx + 2;
}

export async function getCategoryById(id: string) {
  noStore();
  const all = await getAllCategories();
  return all.find((c) => c.id === id) ?? null;
}

export async function getCategoryByIdSafe(id: string) {
  try {
    const category = await getCategoryById(id);
    return { category, error: null as string | null };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to load category.";
    console.error(message);
    return { category: null as Category | null, error: message };
  }
}

export async function updateCategory(input: {
  id: string;
  name: string;
  slug: string;
  kind: CategoryKind;
  description?: string | null;
}) {
  const row = await findCategoryRowById(input.id);
  if (!row) throw new Error("Category not found.");

  const existing = await readSheet(`Categories!A${row}:G${row}`);
  const existingRow = existing[0] ?? [];
  const createdAt = asString(existingRow[5] ?? "") || nowIso();
  const updatedAt = nowIso();
  const newRow = [
    input.id,
    input.slug,
    input.name,
    input.kind,
    input.description ?? "",
    createdAt,
    updatedAt
  ];
  await writeSheet(`Categories!A${row}:G${row}`, [newRow]);
  return true;
}

export async function deleteCategory(id: string) {
  const row = await findCategoryRowById(id);
  if (!row) return false;
  await deleteSheetRow("Categories", row);
  return true;
}
