import { Badge } from "@/components/ui/badge";
import type { CategoryStatus } from "@/lib/categories";
import { cn } from "cn";

const STATUS_STYLES: Record<CategoryStatus, string> = {
  active: "border-emerald-200 bg-emerald-50 text-emerald-700",
  inactive: "border-border bg-muted text-muted-foreground",
};

const STATUS_LABELS: Record<CategoryStatus, string> = {
  active: "Active",
  inactive: "Inactive",
};

type CategoryStatusBadgeProps = {
  status: CategoryStatus;
  className?: string;
};

export function CategoryStatusBadge({
  status,
  className,
}: CategoryStatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn("font-medium", STATUS_STYLES[status], className)}
    >
      {STATUS_LABELS[status]}
    </Badge>
  );
}
