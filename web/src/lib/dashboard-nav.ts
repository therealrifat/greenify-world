import type { LucideIcon } from "lucide-react";
import {
  Boxes,
  ClipboardList,
  CreditCard,
  LayoutDashboard,
  LocationEdit,
  Recycle,
  ShieldCheck,
  Truck,
  UserRound,
  Users,
} from "lucide-react";

import { getProfileHref, ROLE_DASHBOARD_PATHS, type AppRole } from "@/lib/dashboard";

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
      { title: "Request Pickup", href: "/dashboard/request-pickup", icon: Truck },
      { title: "My Requests", href: "/dashboard/requests", icon: Boxes },
      { title: "Payments", href: "/dashboard/payments", icon: CreditCard },
      { title: "Profile", href: getProfileHref("customer"), icon: UserRound },

    ],
  },
  operator: {
    label: "Operator",
    items: [
      { title: "Overview", href: ROLE_DASHBOARD_PATHS.operator, icon: LayoutDashboard },
      { title: "Assigned requests", href: "/operator/dashboard/requests", icon: ClipboardList },
      { title: "Recycling", href: "/operator/dashboard/recycling", icon: Recycle },
      { title: "Profile", href: getProfileHref("operator"), icon: UserRound },
    ],
  },
  admin: {
    label: "Admin",
    items: [
      { title: "Overview", href: ROLE_DASHBOARD_PATHS.admin, icon: LayoutDashboard },
      { title: "Categories", href: "/admin/dashboard/categories", icon: ShieldCheck },
      { title: "Manage Request", href: "/admin/dashboard/request", icon: Truck },
      { title: "Areas", href: "/admin/dashboard/areas", icon: LocationEdit },
      { title: "Operators", href: "/admin/dashboard/operators", icon: Users },
      { title: "Profile", href: getProfileHref("admin"), icon: UserRound },
    ],
  },
};

export function getDashboardNav(role?: string | null): DashboardNavSection {
  if (role && role in DASHBOARD_NAV) {
    return DASHBOARD_NAV[role as AppRole];
  }

  return DASHBOARD_NAV.customer;
}
