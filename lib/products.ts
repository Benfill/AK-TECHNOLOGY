import { unstable_noStore as noStore } from "next/cache";
import crypto from "crypto";
import { appendSheet, readSheet } from "@/lib/sheets";

export type Product = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  imageUrl: string | null;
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

function parseProducts(values: unknown[][]): Product[] {
  if (!values.length) return [];
  const rows = values.slice(1); // skip header
  const products = rows
    .map((row) => {
      const [
        id,
        slug,
        name,
        shortDescription,
        description,
        imageUrl,
        createdAt,
        updatedAt
      ] = row ?? [];

      const p: Product = {
        id: asString(id),
        slug: asString(slug),
        name: asString(name),
        shortDescription: asString(shortDescription),
        description: asString(description),
        imageUrl: asString(imageUrl) || null,
        createdAt: asString(createdAt),
        updatedAt: asString(updatedAt)
      };

      if (!p.id || !p.slug || !p.name) return null;
      return p;
    })
    .filter((p): p is Product => Boolean(p));

  return products;
}

export async function getAllProducts() {
  noStore();
  const values = await readSheet("Products!A1:H");
  const products = parseProducts(values);
  return products.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function getFeaturedProducts(limit = 6) {
  noStore();
  const all = await getAllProducts();
  return all.slice(0, limit);
}

export async function getProductBySlug(slug: string) {
  noStore();
  const all = await getAllProducts();
  return all.find((p) => p.slug === slug) ?? null;
}

async function getAllSlugs() {
  const values = await readSheet("Products!B2:B");
  return values.map((r) => asString(r?.[0])).filter(Boolean);
}

export async function createProduct(input: {
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  imageUrl?: string | null;
}) {
  const id = crypto.randomUUID();
  const createdAt = nowIso();
  const updatedAt = createdAt;

  const existingSlugs = new Set(await getAllSlugs());
  let finalSlug = input.slug;
  if (!finalSlug) finalSlug = "product";
  let candidate = finalSlug;
  let i = 2;
  while (existingSlugs.has(candidate)) candidate = `${finalSlug}-${i++}`;

  const row = [
    id,
    candidate,
    input.name,
    input.shortDescription,
    input.description,
    input.imageUrl ?? "",
    createdAt,
    updatedAt
  ];

  await appendSheet("Products!A1:H", [row]);

  return {
    id,
    slug: candidate,
    name: input.name,
    shortDescription: input.shortDescription,
    description: input.description,
    imageUrl: input.imageUrl ?? null,
    createdAt,
    updatedAt
  } satisfies Product;
}
