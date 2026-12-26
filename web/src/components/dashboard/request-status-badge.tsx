import { Badge } from "@/components/ui/badge";
import { cn } from "cn";

const REQUEST_STATUS_STYLES: Record<string, string> = {
  REQUESTED: "border-sky-200 bg-sky-50 text-sky-700",
  APPROVED: "border-indigo-200 bg-indigo-50 text-indigo-700",
  SCHEDULED: "border-amber-200 bg-amber-50 text-amber-700",
  COLLECTED: "border-violet-200 bg-violet-50 text-violet-700",
  AWAITING_PAYMENT: "border-orange-200 bg-orange-50 text-orange-700",
  PAID: "border-teal-200 bg-teal-50 text-teal-700",
  COMPLETED: "border-emerald-200 bg-emerald-50 text-emerald-700",
};

const PAYMENT_STATUS_STYLES: Record<string, string> = {
  UNPAID: "border-amber-200 bg-amber-50 text-amber-700",
  PENDING: "border-amber-200 bg-amber-50 text-amber-700",
  PAID: "border-emerald-200 bg-emerald-50 text-emerald-700",
  FAILED: "border-red-200 bg-red-50 text-red-700",
};

function formatStatus(value: string) {
  return value
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

type StatusBadgeProps = {
  status: string;
  kind: "request" | "payment";
};

export function StatusBadge({ status, kind }: StatusBadgeProps) {
  const styles =
    kind === "request" ? REQUEST_STATUS_STYLES : PAYMENT_STATUS_STYLES;

  return (
    <Badge
      variant="outline"
      className={cn(
        "font-medium",
        styles[status] ?? "border-border bg-muted text-muted-foreground",
      )}
    >
      {formatStatus(status)}
    </Badge>
  );
}
