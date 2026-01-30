import { z } from "zod";
import { isAdmin } from "@/lib/auth";
import { updateLeadStatus } from "@/lib/leads";

export const dynamic = "force-dynamic";

const BodySchema = z.object({
  status: z.enum(["new", "in_progress", "quoted", "won", "lost", "closed"])
});

export async function PATCH(req: Request, ctx: { params: { id: string } }) {
  if (!(await isAdmin())) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const parsed = BodySchema.safeParse(body);
  if (!parsed.success) return Response.json({ error: "Invalid status." }, { status: 400 });

  try {
    await updateLeadStatus(ctx.params.id, parsed.data.status);
    return Response.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update status.";
    return Response.json({ error: message }, { status: 500 });
  }
}

