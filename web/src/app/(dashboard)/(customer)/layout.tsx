import { requireDashboardRole } from "@/lib/user";

export default async function CustomerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireDashboardRole("customer");
  return <>{children}</>;
}
