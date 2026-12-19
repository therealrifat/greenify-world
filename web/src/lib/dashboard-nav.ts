import type { LucideIcon } from "lucide-react";
import {
  ClipboardList,
  CreditCard,
  LayoutDashboard,
  Recycle,
  ShieldCheck,
  Truck,
  UserRound,
  Users,
} from "lucide-react";

import { ROLE_DASHBOARD_PATHS, type AppRole } from "@/lib/dashboard";

export type DashboardNavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
};

export type DashboardNavSection = {
  label: string;
  items: DashboardNavItem[];
};

export const DASHBOARD_NAV: Record<AppRole, DashboardNavSection> = {
  customer: {
    label: "Customer",
    items: [
      { title: "Overview", href: ROLE_DASHBOARD_PATHS.customer, icon: LayoutDashboard },
      { title: "Request pickup", href: "/dashboard/request-pickup", icon: Truck },
      { title: "Payment", href: "/dashboard/payment", icon: CreditCard },
      { title: "Profile", href: "/dashboard/profile", icon: UserRound },
      { title: "Profiles", href: "/dashboard/profiles", icon: UserRound },
    ],
  },
  operator: {
    label: "Operator",
    items: [
      { title: "Overview", href: ROLE_DASHBOARD_PATHS.operator, icon: LayoutDashboard },
      { title: "Assigned requests", href: "/operator/dashboard/assigned-requests", icon: ClipboardList },
      { title: "Recycling", href: "/operator/dashboard/recycling", icon: Recycle },
    ],
  },
  admin: {
    label: "Admin",
    items: [
      { title: "Overview", href: ROLE_DASHBOARD_PATHS.admin, icon: LayoutDashboard },
      { title: "Categories", href: "/admin/dashboard/categories", icon: ShieldCheck },
      { title: "Operators", href: "/admin/dashboard/operators", icon: Users },
    ],
  },
};

export function getDashboardNav(role?: string | null): DashboardNavSection {
  if (role && role in DASHBOARD_NAV) {
    return DASHBOARD_NAV[role as AppRole];
  }

  return DASHBOARD_NAV.customer;
}
