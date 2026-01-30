import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const admin = await isAdmin();
  return Response.json({ admin });
}

