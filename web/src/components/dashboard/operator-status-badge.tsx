import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { OperatorStatus } from "@/lib/operators";

type OperatorStatusBadgeProps = {
  status: OperatorStatus;
};

export function OperatorStatusBadge({ status }: OperatorStatusBadgeProps) {
  const isActive = status === "active";

  return (
    <Badge
      className={cn(
        isActive
          ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-50"
          : "border-zinc-200 bg-zinc-100 text-zinc-600 hover:bg-zinc-100",
      )}
      variant="outline"
    >
      {isActive ? "Active" : "Deactive"}
    </Badge>
  );
}
