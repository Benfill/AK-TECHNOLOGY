import { isAdmin } from "@/lib/auth";
import { seedDemoData } from "@/lib/seed";

export const dynamic = "force-dynamic";

export async function POST() {
  const admin = await isAdmin();
  if (!admin) return Response.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const result = await seedDemoData();
    return Response.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to seed demo data.";
    return Response.json({ error: message }, { status: 500 });
  }
}

