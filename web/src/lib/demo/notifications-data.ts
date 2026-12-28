import type { AppRole } from "@/lib/dashboard";

export type DashboardNotification = {
  id: string;
  title: string;
  message: string;
  timeLabel: string;
  read: boolean;
  href?: string;
};

// Demo data only. Replace getDemoNotifications with MongoDB queries later.
const DEMO_NOTIFICATIONS_BY_ROLE: Record<AppRole, DashboardNotification[]> = {
  customer: [
    {
      id: "customer-1",
      title: "Pickup scheduled",
      message: "Your plastic and paper collection is scheduled for Dec 30 at 10:00 AM.",
      timeLabel: "5 min ago",
      read: false,
      href: "/dashboard/requests",
    },
    {
      id: "customer-2",
      title: "Request approved",
      message: "Pickup request #REQ-2048 was approved by our team.",
      timeLabel: "2 hours ago",
      read: false,
      href: "/dashboard/requests",
    },
    {
      id: "customer-3",
      title: "Payment reminder",
      message: "Complete payment for your last collection to keep your schedule active.",
      timeLabel: "Yesterday",
      read: false,
      href: "/dashboard/payments",
    },
    {
      id: "customer-4",
      title: "Waste collected",
      message: "We collected 24 kg of recyclables from your last pickup.",
      timeLabel: "3 days ago",
      read: false,
      href: "/dashboard/requests",
    },
  ],
  operator: [
    {
      id: "operator-1",
      title: "New assigned request",
      message: "Request #REQ-2051 in Dhanmondi is ready for scheduling.",
      timeLabel: "10 min ago",
      read: false,
      href: "/operator/dashboard/requests",
    },
    {
      id: "operator-2",
      title: "Pickup schedule updated",
      message: "Your Dec 29 route now includes 3 additional pickups.",
      timeLabel: "1 hour ago",
      read: false,
      href: "/operator/dashboard/requests",
    },
    {
      id: "operator-3",
      title: "Collection verified",
      message: "Collected weights for request #REQ-2044 were submitted successfully.",
      timeLabel: "Yesterday",
      read: false,
      href: "/operator/dashboard/recycling",
    },
    {
      id: "operator-4",
      title: "Route reminder",
      message: "Bring extra collection bags for the Mirpur route tomorrow.",
      timeLabel: "2 days ago",
      read: false,
    },
  ],
  admin: [
    {
      id: "admin-1",
      title: "New pickup request",
      message: "A customer submitted request #REQ-2052 for glass and metal.",
      timeLabel: "3 min ago",
      read: false,
      href: "/admin/dashboard/request",
    },
    {
      id: "admin-2",
      title: "New operator account",
      message: "A newly created operator profile is ready for review.",
      timeLabel: "45 min ago",
      read: false,
      href: "/admin/dashboard/operators",
    },
    {
      id: "admin-3",
      title: "Payment received",
      message: "Payment of ৳1,250 was confirmed for request #REQ-2040.",
      timeLabel: "4 hours ago",
      read: false,
      href: "/admin/dashboard",
    },
    {
      id: "admin-4",
      title: "Monthly report ready",
      message: "December collection statistics are available to review.",
      timeLabel: "Yesterday",
      read: true,
      href: "/admin/dashboard",
    },
  ],
};

export function getDemoNotifications(role: AppRole): DashboardNotification[] {
  return DEMO_NOTIFICATIONS_BY_ROLE[role];
}
