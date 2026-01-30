import { NextResponse } from "next/server";
import { z } from "zod";
import crypto from "crypto";
import { appendSheet, readSheet } from "@/lib/sheets";

const LeadSchema = z.object({
  productId: z.string().min(1),
  name: z.string().min(1).max(120),
  email: z.string().email().max(200),
  phone: z.string().max(50).optional().nullable(),
  company: z.string().max(120).optional().nullable(),
  message: z.string().max(2000).optional().nullable()
});

function normalizeOptional(v: unknown) {
  if (typeof v !== "string") return undefined;
  const trimmed = v.trim();
  return trimmed.length ? trimmed : undefined;
}

function asString(v: unknown) {
  if (v === null || v === undefined) return "";
  return String(v);
}

async function findProductById(productId: string) {
  const values = await readSheet("Products!A1:K");
  const header = values[0] ?? [];
  const hasHeader = asString(header?.[0]).toLowerCase().includes("id");
  const rows = hasHeader ? values.slice(1) : values;
  for (const row of rows) {
    const [id, slug, name] = row ?? [];
    if (asString(id) === productId) {
      return { id: asString(id), slug: asString(slug), name: asString(name) };
    }
  }
  return null;
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = LeadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  }

  const lead = parsed.data;

  const product = await findProductById(lead.productId);
  if (!product) return NextResponse.json({ error: "Product not found." }, { status: 404 });

  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  await appendSheet("Leads!A1:K", [
    [
      id,
      product.id,
      product.slug,
      product.name,
      lead.name.trim(),
      lead.email.trim(),
      normalizeOptional(lead.phone) ?? "",
      normalizeOptional(lead.company) ?? "",
      normalizeOptional(lead.message) ?? "",
      createdAt,
      "new"
    ]
  ]);

  return NextResponse.json({ ok: true });
}
