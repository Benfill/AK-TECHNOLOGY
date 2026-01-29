import { requireAdmin } from "@/lib/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Server-side guard
  await requireAdmin();

  return <>{children}</>;
}
