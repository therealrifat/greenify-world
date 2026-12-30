import type { Metadata } from "next";

import { AccessDeniedContent } from "@/components/status-pages/access-denied-content";
import { getDashboardHref } from "@/lib/dashboard";
import { getServerUserRole, requireSession } from "@/lib/user";

export const metadata: Metadata = {
  title: "403 - Access Denied | Greenify World",
  description: "Your account doesn't have permission to open this dashboard.",
};

export default async function UnauthorizedPage() {
  await requireSession();
  const role = await getServerUserRole();
  const dashboardHref = getDashboardHref(role);

  return <AccessDeniedContent role={role} dashboardHref={dashboardHref} />;
}
