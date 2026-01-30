import crypto from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { appendSheet } from "@/lib/sheets";

const ContactSchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email().max(200),
  phone: z.string().max(50).optional().nullable(),
  message: z.string().min(1).max(2000)
});

function normalizeOptional(v: unknown) {
  if (typeof v !== "string") return "";
  const trimmed = v.trim();
  return trimmed.length ? trimmed : "";
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = ContactSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid form data." }, { status: 400 });

  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  // Columns: id,name,email,phone,message,createdAt,status
  await appendSheet("Contacts!A1:G", [
    [
      id,
      parsed.data.name.trim(),
      parsed.data.email.trim(),
      normalizeOptional(parsed.data.phone),
      parsed.data.message.trim(),
      createdAt,
      "new"
    ]
  ]);

  return NextResponse.json({ ok: true });
}
