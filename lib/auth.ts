import crypto from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { firebaseAdminEnabled, getAdminAuth } from "@/lib/firebaseAdmin";

const ADMIN_COOKIE = "ak_admin";
const FIREBASE_COOKIE = "ak_session";

type AuthMode = "password" | "firebase";

export function getAuthMode(): AuthMode {
  const mode = (process.env.AUTH_MODE ?? "").toLowerCase();
  if (mode === "firebase" || mode === "password") return mode;
  return firebaseAdminEnabled() ? "firebase" : "password";
}

function getCookieSecret() {
  const secret = process.env.COOKIE_SECRET;
  if (!secret) throw new Error("Missing COOKIE_SECRET in environment.");
  return secret;
}

function base64url(input: string) {
  return Buffer.from(input).toString("base64url");
}

function unbase64url(input: string) {
  return Buffer.from(input, "base64url").toString("utf8");
}

function sign(value: string) {
  return crypto.createHmac("sha256", getCookieSecret()).update(value).digest("base64url");
}

type AdminSession = { exp: number };

export function setAdminSession(days = 30) {
  if (getAuthMode() !== "password") throw new Error("setAdminSession is only for password auth.");
  const exp = Date.now() + days * 24 * 60 * 60 * 1000;
  const payload = base64url(JSON.stringify({ exp } satisfies AdminSession));
  const sig = sign(payload);
  const cookieValue = `${payload}.${sig}`;

  cookies().set({
    name: ADMIN_COOKIE,
    value: cookieValue,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(exp)
  });
}

export function clearAdminSession() {
  // clear password cookie
  cookies().set({
    name: ADMIN_COOKIE,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(0)
  });

  // clear firebase cookie
  cookies().set({
    name: FIREBASE_COOKIE,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(0)
  });
}

function allowlistedEmail(email: string | undefined | null) {
  const list = (process.env.ADMIN_EMAIL_ALLOWLIST ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (!list.length) return false;
  if (!email) return false;
  return list.includes(email);
}

export async function isAdmin() {
  const mode = getAuthMode();
  if (mode === "firebase") {
    const cookie = cookies().get(FIREBASE_COOKIE)?.value;
    if (!cookie) return false;
    try {
      const decoded = await getAdminAuth().verifySessionCookie(cookie, true);
      const claimAdmin = Boolean((decoded as unknown as { admin?: boolean }).admin);
      return claimAdmin || allowlistedEmail(decoded.email);
    } catch {
      return false;
    }
  }

  const raw = cookies().get(ADMIN_COOKIE)?.value;
  if (!raw) return false;

  const [payload, sig] = raw.split(".");
  if (!payload || !sig) return false;

  const expected = sign(payload);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  if (!crypto.timingSafeEqual(a, b)) return false;

  try {
    const session = JSON.parse(unbase64url(payload)) as AdminSession;
    return typeof session.exp === "number" && Date.now() < session.exp;
  } catch {
    return false;
  }
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

export function verifyAdminPassword(password: string) {
  if (getAuthMode() !== "password") throw new Error("Password auth is disabled.");
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) throw new Error("Missing ADMIN_PASSWORD in environment.");
  const a = Buffer.from(password);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
