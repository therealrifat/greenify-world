export type DashboardNotification = {
  _id: string;
  userId: string;
  title: string;
  message: string;
  timeLabel: string;
  read: boolean;
  href?: string;
};

export function formatNotificationTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  const diffMs = Date.now() - date.getTime();
  const minute = 60_000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (diffMs < minute) return "Just now";
  if (diffMs < hour) return `${Math.floor(diffMs / minute)} min ago`;
  if (diffMs < day) return `${Math.floor(diffMs / hour)} hours ago`;
  if (diffMs < day * 2) return "Yesterday";
  if (diffMs < day * 7) return `${Math.floor(diffMs / day)} days ago`;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: date.getFullYear() === new Date().getFullYear() ? undefined : "numeric",
  });
}

// Demo data only. Replace with MongoDB notifications fetched by userId later.
export const DEMO_NOTIFICATIONS: DashboardNotification[] = [
  {
    _id: "6b32bd2f6ccc63cb0e28519c",
    userId: "6b2577a8a07aac90230c9618",
    title: "Recycling Completed",
    message: "Your collected waste has been successfully recycled.",
    timeLabel: "2026-12-28T19:49:03.625Z",
    read: false,
    href: "/dashboard/requests/",
  },
  {
    _id: "6b32bd2f6ccc63cb0e28519d",
    userId: "6b2577a8a07aac90230c9618",
    title: "Pickup Scheduled",
    message: "Your pickup request #REQ-2048 is scheduled for Dec 30 at 10:00 AM.",
    timeLabel: "2026-12-28T14:10:00.000Z",
    read: false,
    href: "/dashboard/requests/",
  },
  {
    _id: "6b32bd2f6ccc63cb0e28519e",
    userId: "6b2577a8a07aac90230c9618",
    title: "Payment Reminder",
    message: "Please complete payment for your recent collection.",
    timeLabel: "2026-12-27T09:30:00.000Z",
    read: true,
    href: "/dashboard/payments",
  },
  {
    _id: "6b32bd2f6ccc63cb0e2851a1",
    userId: "6b2577a8a07aac90230c9621",
    title: "New Assigned Request",
    message: "Request #REQ-2051 in Dhanmondi is ready for scheduling.",
    timeLabel: "2026-12-29T04:15:00.000Z",
    read: false,
    href: "/operator/dashboard/requests",
  },
  {
    _id: "6b32bd2f6ccc63cb0e2851a2",
    userId: "6b2577a8a07aac90230c9621",
    title: "Route Reminder",
    message: "Bring extra collection bags for the Mirpur route tomorrow.",
    timeLabel: "2026-12-28T08:00:00.000Z",
    read: true,
    href: "/operator/dashboard/requests",
  },
  {
    _id: "6b32bd2f6ccc63cb0e2851b1",
    userId: "6b2577a8a07aac90230c9631",
    title: "New Pickup Request",
    message: "A customer submitted a new pickup request for glass and metal.",
    timeLabel: "2026-12-29T03:45:00.000Z",
    read: false,
    href: "/admin/dashboard/request",
  },
  {
    _id: "6b32bd2f6ccc63cb0e2851b2",
    userId: "6b2577a8a07aac90230c9631",
    title: "Payment Received",
    message: "Payment of ৳1,250 was confirmed for request #REQ-2040.",
    timeLabel: "2026-12-28T16:20:00.000Z",
    read: true,
    href: "/admin/dashboard",
  },
];

export function getDemoNotificationsByUserId(userId: string): DashboardNotification[] {
  return DEMO_NOTIFICATIONS
    .filter((notification) => notification.userId === userId)
    .sort((a, b) => +new Date(b.timeLabel) - +new Date(a.timeLabel));
}
