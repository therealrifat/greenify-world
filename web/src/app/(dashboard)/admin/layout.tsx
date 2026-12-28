import { requireDashboardRole } from "@/lib/user";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireDashboardRole("admin");
  return <>{children}</>;
}
