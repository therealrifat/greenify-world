import { requireDashboardRole } from "@/lib/user";

export default async function OperatorDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireDashboardRole("operator");
  return <>{children}</>;
}
