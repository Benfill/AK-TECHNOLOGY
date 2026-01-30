import { unstable_noStore as noStore } from "next/cache";
import crypto from "crypto";
import { appendSheet, deleteSheetRow, readSheet, writeSheet } from "@/lib/sheets";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string | null;
  quantity: number;
  price: number | null;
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

function asNumber(v: unknown) {
  if (v === null || v === undefined) return 0;
  if (typeof v === "number" && Number.isFinite(v)) return v;
  const n = Number(String(v).trim());
  return Number.isFinite(n) ? n : 0;
}

function asMoney(v: unknown) {
  if (v === null || v === undefined) return null;
  if (typeof v === "number" && Number.isFinite(v)) return v;
  const s = String(v).trim();
  if (!s.length) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

function parseProducts(values: unknown[][]): Product[] {
  if (!values.length) return [];

  const norm = (v: unknown) => asString(v).trim().toLowerCase().replace(/[^a-z0-9]/g, "");
  const header = (values[0] ?? []).map(norm);
  const hasHeader = header.includes("id") && header.includes("slug") && header.includes("name");
  const rows = hasHeader ? values.slice(1) : values;

  const idx = (key: string, fallback: number) => {
    const i = header.indexOf(key);
    return i >= 0 ? i : fallback;
  };

  const iId = idx("id", 0);
  const iSlug = idx("slug", 1);
  const iName = idx("name", 2);
  const iShort = idx("shortdescription", 3);
  const iDesc = idx("description", 4);
  const iImage = idx("imageurl", 5);
  const iCategory = idx("category", -1);
  const iQuantity = idx("quantity", -1);
  const iPrice = idx("price", -1);
  const iCreatedAt = idx("createdat", iCategory >= 0 ? (iQuantity >= 0 || iPrice >= 0 ? 9 : 7) : 6);
  const iUpdatedAt = idx("updatedat", iCategory >= 0 ? (iQuantity >= 0 || iPrice >= 0 ? 10 : 8) : 7);

  const looksLikeIso = (v: unknown) => {
    const s = asString(v);
    return s.length >= 10 && s.includes("T") && s.includes(":");
  };

  const products = rows
    .map((row) => {
      const id = (row ?? [])[iId];
      const slug = (row ?? [])[iSlug];
      const name = (row ?? [])[iName];
      const shortDescription = (row ?? [])[iShort];
      const description = (row ?? [])[iDesc];
      const imageUrl = (row ?? [])[iImage];
      const rawRow = row ?? [];

      let category = iCategory >= 0 ? rawRow[iCategory] : "";
      let quantity = iQuantity >= 0 ? rawRow[iQuantity] : "";
      let price = iPrice >= 0 ? rawRow[iPrice] : "";
      let createdAt = rawRow[iCreatedAt];
      let updatedAt = rawRow[iUpdatedAt];

      // Backward compatibility:
      // - Old sheet: no "category" column (createdAt at 6, updatedAt at 7)
      // - New sheet: includes "category" (category at 6, createdAt at 7, updatedAt at 8)
      // If header is missing/outdated, infer based on row shape + ISO timestamps.
      if (iCategory < 0 && rawRow.length >= 9 && looksLikeIso(rawRow[7]) && looksLikeIso(rawRow[8])) {
        category = rawRow[6];
        createdAt = rawRow[7];
        updatedAt = rawRow[8];
      }

      // Newer sheet variants may include quantity + price:
      // id,slug,name,short,desc,image,category,quantity,price,createdAt,updatedAt
      if (
        (iQuantity < 0 || iPrice < 0) &&
        rawRow.length >= 11 &&
        looksLikeIso(rawRow[9]) &&
        looksLikeIso(rawRow[10])
      ) {
        category = rawRow[6];
        quantity = rawRow[7];
        price = rawRow[8];
        createdAt = rawRow[9];
        updatedAt = rawRow[10];
      }

      const p: Product = {
        id: asString(id),
        slug: asString(slug),
        name: asString(name),
        category: asString(category) || null,
        quantity: Math.max(0, Math.floor(asNumber(quantity))),
        price: asMoney(price),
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
  const values = await readSheet("Products!A1:K");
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

export async function getProductById(id: string) {
  noStore();
  const all = await getAllProducts();
  return all.find((p) => p.id === id) ?? null;
}

export async function getProductByIdSafe(id: string) {
  try {
    const product = await getProductById(id);
    return { product, error: null as string | null };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to load product.";
    console.error(message);
    return { product: null as Product | null, error: message };
  }
}

export async function getAllProductsSafe() {
  try {
    const products = await getAllProducts();
    return { products, error: null as string | null };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to load products.";
    console.error(message);
    return { products: [] as Product[], error: message };
  }
}

export async function getProductBySlugSafe(slug: string) {
  try {
    const product = await getProductBySlug(slug);
    return { product, error: null as string | null };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to load product.";
    console.error(message);
    return { product: null as Product | null, error: message };
  }
}

async function getAllSlugs() {
  const values = await readSheet("Products!B2:B");
  return values.map((r) => asString(r?.[0])).filter(Boolean);
}

export async function createProduct(input: {
  name: string;
  slug: string;
  category?: string | null;
  quantity: number;
  price?: number | null;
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
    input.category ?? "",
    Math.max(0, Math.floor(input.quantity)),
    input.price ?? "",
    createdAt,
    updatedAt
  ];

  await appendSheet("Products!A1:K", [row]);

  return {
    id,
    slug: candidate,
    name: input.name,
    category: input.category ?? null,
    quantity: Math.max(0, Math.floor(input.quantity)),
    price: input.price ?? null,
    shortDescription: input.shortDescription,
    description: input.description,
    imageUrl: input.imageUrl ?? null,
    createdAt,
    updatedAt
  } satisfies Product;
}

async function findProductRowById(id: string) {
  const values = await readSheet("Products!A2:A");
  const idx = values.findIndex((r) => asString(r?.[0]) === id);
  if (idx === -1) return null;
  return idx + 2; // 1-based row number
}

export async function updateProduct(input: {
  id: string;
  name: string;
  slug: string;
  category?: string | null;
  quantity: number;
  price?: number | null;
  shortDescription: string;
  description: string;
  imageUrl?: string | null;
}) {
  const row = await findProductRowById(input.id);
  if (!row) throw new Error("Product not found.");

  const existing = await readSheet(`Products!A${row}:K${row}`);
  const existingRow = existing[0] ?? [];
  const createdAt = asString(existingRow[9] ?? existingRow[7] ?? existingRow[6] ?? "") || nowIso();

  const updatedAt = nowIso();
  const newRow = [
    input.id,
    input.slug,
    input.name,
    input.shortDescription,
    input.description,
    input.imageUrl ?? "",
    input.category ?? "",
    Math.max(0, Math.floor(input.quantity)),
    input.price ?? "",
    createdAt,
    updatedAt
  ];

  await writeSheet(`Products!A${row}:K${row}`, [newRow]);
  return true;
}

export async function deleteProduct(id: string) {
  const row = await findProductRowById(id);
  if (!row) return false;
  await deleteSheetRow("Products", row);
  return true;
}

export async function decrementProductStock(productId: string, quantity: number) {
  if (!Number.isFinite(quantity) || quantity <= 0) throw new Error("Invalid quantity.");

  const row = await findProductRowById(productId);
  if (!row) throw new Error("Product not found.");

  const existing = await readSheet(`Products!A${row}:K${row}`);
  const r = existing[0] ?? [];

  const id = asString(r[0]);
  const slug = asString(r[1]);
  const name = asString(r[2]);
  const shortDescription = asString(r[3]);
  const description = asString(r[4]);
  const imageUrl = asString(r[5]);
  const category = asString(r[6]);
  const currentQty = Math.max(0, Math.floor(asNumber(r[7] ?? 0)));
  const price = asMoney(r[8]);

  if (currentQty < quantity) throw new Error("Out of stock.");

  const createdAt = asString(r[9]) || nowIso();
  const updatedAt = nowIso();
  const nextQty = currentQty - quantity;

  const newRow = [
    id,
    slug,
    name,
    shortDescription,
    description,
    imageUrl,
    category,
    nextQty,
    price ?? "",
    createdAt,
    updatedAt
  ];

  await writeSheet(`Products!A${row}:K${row}`, [newRow]);

  return {
    id,
    slug,
    name,
    category: category || null,
    quantity: nextQty,
    price
  };
}
