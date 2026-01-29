import crypto from "crypto";
import { unstable_noStore as noStore } from "next/cache";
import { appendSheet, deleteSheetRow, readSheet, writeSheet } from "@/lib/sheets";

export type Service = {
  id: string;
  slug: string;
  name: string;
  category: string | null;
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

function parseServices(values: unknown[][]): Service[] {
  if (!values.length) return [];
  const header = (values[0] ?? []).map((v) => asString(v).trim().toLowerCase());
  const hasHeader = header.includes("id") && header.includes("slug") && header.includes("name");
  const rows = hasHeader ? values.slice(1) : values;

  const services = rows
    .map((row) => {
      const [id, slug, name, shortDescription, description, imageUrl, category, createdAt, updatedAt] =
        row ?? [];
      const s: Service = {
        id: asString(id),
        slug: asString(slug),
        name: asString(name),
        category: asString(category) || null,
        shortDescription: asString(shortDescription),
        description: asString(description),
        imageUrl: asString(imageUrl) || null,
        createdAt: asString(createdAt),
        updatedAt: asString(updatedAt)
      };
      if (!s.id || !s.slug || !s.name) return null;
      return s;
    })
    .filter((s): s is Service => Boolean(s));

  return services;
}

export async function getAllServices() {
  noStore();
  const values = await readSheet("Services!A1:I");
  const services = parseServices(values);
  return services.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function getAllServicesSafe() {
  try {
    const services = await getAllServices();
    return { services, error: null as string | null };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to load services.";
    console.error(message);
    return { services: [] as Service[], error: message };
  }
}

export async function getServiceBySlug(slug: string) {
  noStore();
  const all = await getAllServices();
  return all.find((s) => s.slug === slug) ?? null;
}

export async function getServiceById(id: string) {
  noStore();
  const all = await getAllServices();
  return all.find((s) => s.id === id) ?? null;
}

export async function getServiceByIdSafe(id: string) {
  try {
    const service = await getServiceById(id);
    return { service, error: null as string | null };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to load service.";
    console.error(message);
    return { service: null as Service | null, error: message };
  }
}

export async function getServiceBySlugSafe(slug: string) {
  try {
    const service = await getServiceBySlug(slug);
    return { service, error: null as string | null };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to load service.";
    console.error(message);
    return { service: null as Service | null, error: message };
  }
}

async function getAllSlugs() {
  const values = await readSheet("Services!B2:B");
  return values.map((r) => asString(r?.[0])).filter(Boolean);
}

export async function createService(input: {
  id?: string;
  name: string;
  slug: string;
  category?: string | null;
  shortDescription: string;
  description: string;
  imageUrl?: string | null;
}) {
  const id = input.id ?? crypto.randomUUID();
  const createdAt = nowIso();
  const updatedAt = createdAt;

  const existingSlugs = new Set(await getAllSlugs());
  let base = input.slug || "service";
  let candidate = base;
  let i = 2;
  while (existingSlugs.has(candidate)) candidate = `${base}-${i++}`;

  await appendSheet("Services!A1:I", [
    [
      id,
      candidate,
      input.name,
      input.shortDescription,
      input.description,
      input.imageUrl ?? "",
      input.category ?? "",
      createdAt,
      updatedAt
    ]
  ]);

  return {
    id,
    slug: candidate,
    name: input.name,
    category: input.category ?? null,
    shortDescription: input.shortDescription,
    description: input.description,
    imageUrl: input.imageUrl ?? null,
    createdAt,
    updatedAt
  } satisfies Service;
}

async function findServiceRowById(id: string) {
  const values = await readSheet("Services!A2:A");
  const idx = values.findIndex((r) => asString(r?.[0]) === id);
  if (idx === -1) return null;
  return idx + 2;
}

export async function updateService(input: {
  id: string;
  name: string;
  slug: string;
  category?: string | null;
  shortDescription: string;
  description: string;
  imageUrl?: string | null;
}) {
  const row = await findServiceRowById(input.id);
  if (!row) throw new Error("Service not found.");

  const existing = await readSheet(`Services!A${row}:I${row}`);
  const existingRow = existing[0] ?? [];
  const createdAt = asString(existingRow[7] ?? "") || nowIso();
  const updatedAt = nowIso();
  const newRow = [
    input.id,
    input.slug,
    input.name,
    input.shortDescription,
    input.description,
    input.imageUrl ?? "",
    input.category ?? "",
    createdAt,
    updatedAt
  ];
  await writeSheet(`Services!A${row}:I${row}`, [newRow]);
  return true;
}

export async function deleteService(id: string) {
  const row = await findServiceRowById(id);
  if (!row) return false;
  await deleteSheetRow("Services", row);
  return true;
}
