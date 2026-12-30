export const ROLE_DASHBOARD_PATHS = {
  customer: "/dashboard",
  operator: "/operator/dashboard",
  admin: "/admin/dashboard",
} as const;

export type AppRole = keyof typeof ROLE_DASHBOARD_PATHS;

export function isAppRole(role?: string | null): role is AppRole {
  return Boolean(role && role in ROLE_DASHBOARD_PATHS);
}

export function getDashboardHref(role?: string | null) {
  if (isAppRole(role)) {
    return ROLE_DASHBOARD_PATHS[role];
  }

  return ROLE_DASHBOARD_PATHS.customer;
}

const ROLE_PROFILE_PATHS = {
  customer: "/dashboard/profile",
  operator: "/operator/dashboard/profile",
  admin: "/admin/dashboard/profile",
} as const;

export function getProfileHref(role?: string | null) {
  if (isAppRole(role)) {
    return ROLE_PROFILE_PATHS[role];
  }

  return ROLE_PROFILE_PATHS.customer;
}
