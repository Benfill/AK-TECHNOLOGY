import { getAllCategoriesSafe } from "@/lib/categories";

export const dynamic = "force-dynamic";

export async function GET() {
  const { categories, error } = await getAllCategoriesSafe();
  if (error) return Response.json({ error }, { status: 500 });
  return Response.json({ categories });
}

