export const ROLE_DASHBOARD_PATHS = {
  customer: "/dashboard",
  operator: "/operator/dashboard",
  admin: "/admin/dashboard",
} as const;

export type AppRole = keyof typeof ROLE_DASHBOARD_PATHS;

export function getDashboardHref(role?: string | null) {
  if (role && role in ROLE_DASHBOARD_PATHS) {
    return ROLE_DASHBOARD_PATHS[role as AppRole];
  }

  return ROLE_DASHBOARD_PATHS.customer;
}
