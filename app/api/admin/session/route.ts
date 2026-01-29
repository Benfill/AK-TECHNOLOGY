import { NextResponse } from "next/server";
import { z } from "zod";
import { cookies } from "next/headers";
import { getAdminAuth } from "@/lib/firebaseAdmin";

const BodySchema = z.object({ idToken: z.string().min(50) });
const COOKIE_NAME = "ak_session";

function allowlistedEmail(email: string | undefined | null) {
  const list = (process.env.ADMIN_EMAIL_ALLOWLIST ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (!list.length) return false;
  if (!email) return false;
  return list.includes(email);
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const parsed = BodySchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid token." }, { status: 400 });

    const auth = getAdminAuth();
    const decoded = await auth.verifyIdToken(parsed.data.idToken);

    const isAdminClaim = Boolean((decoded as unknown as { admin?: boolean }).admin);
    if (!isAdminClaim && !allowlistedEmail(decoded.email)) {
      return NextResponse.json({ error: "Not allowed." }, { status: 403 });
    }

    const expiresIn = 7 * 24 * 60 * 60 * 1000; // 7 days
    const sessionCookie = await auth.createSessionCookie(parsed.data.idToken, { expiresIn });

    cookies().set({
      name: COOKIE_NAME,
      value: sessionCookie,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      expires: new Date(Date.now() + expiresIn)
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create session.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE() {
  cookies().set({
    name: COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(0)
  });
  return NextResponse.json({ ok: true });
}
