export const REQUEST_STATUS_FLOW = [
  "REQUESTED",
  "APPROVED",
  "SCHEDULED",
  "COLLECTED",
  "AWAITING_PAYMENT",
  "PAID",
  "COMPLETED",
] as const;

export type RequestStatus = (typeof REQUEST_STATUS_FLOW)[number];

export const PICKUP_REQUEST_STATUS_OPTIONS = [
  { value: "all", label: "All statuses" },
  ...REQUEST_STATUS_FLOW.map((status) => ({
    value: status,
    label: formatPickupStatusLabel(status),
  })),
] as const;

export type PickupRequestStatusOption = (typeof PICKUP_REQUEST_STATUS_OPTIONS)[number];

export function formatPickupDate(value?: string | null) {
  if (!value) return "—";

  const date = value.includes("T") ? new Date(value) : new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function formatRequestId(id?: string | null) {
  if (!id) return "—";
  return id.slice(-6).toUpperCase();
}

export function formatPickupStatusLabel(value: string) {
  return value
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
