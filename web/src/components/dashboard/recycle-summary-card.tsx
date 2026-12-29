import { Leaf, Recycle, Scale, Trash2 } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { RecycleSummaryRecord } from "@/lib/demo/recycle-summary-data";

function formatCenter(value: string) {
  if (!value) return "—";
  return value
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function formatStatus(value: string) {
  if (!value) return "—";
  return value
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function Stat({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: typeof Recycle;
}) {
  return (
    <div className="rounded-lg border bg-muted/30 p-4">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Icon className="size-4 text-primary" />
        <span>{label}</span>
      </div>
      <p className="mt-2 text-xl font-semibold">{value}</p>
    </div>
  );
}

export function RecycleSummaryCard({ summary }: { summary: RecycleSummaryRecord }) {
  const totalWeight = summary.totalRecycleWeight + summary.totalNonRecycleWeight;
  console.log(summary)
  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle className="flex items-center gap-2">
          <Recycle className="size-5 text-primary" />
          Recycling summary
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          This completed request has been processed for recycling.
        </p>
      </CardHeader>
      <CardContent className="space-y-5 pt-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <Stat
            label="Recycled weight"
            value={`${summary.totalRecycleWeight} kg`}
            icon={Leaf}
          />
          <Stat
            label="Non-recyclable weight"
            value={`${summary.totalNonRecycleWeight} kg`}
            icon={Trash2}
          />
          <Stat label="Total collected" value={`${totalWeight} kg`} icon={Scale} />
        </div>

        <dl className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <dt className="text-sm text-muted-foreground">Processing status</dt>
            <dd className="text-sm font-medium">{formatStatus(summary.processingStatus)}</dd>
          </div>
          <div className="space-y-1">
            <dt className="text-sm text-muted-foreground">Recycling center</dt>
            <dd className="text-sm font-medium">{formatCenter(summary.recyclingCenter)}</dd>
          </div>
          <div className="space-y-1 sm:col-span-2">
            <dt className="text-sm text-muted-foreground">Recycling note</dt>
            <dd className="text-sm font-medium">
              {summary.recyclingNote?.trim() || "No recycling note."}
            </dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}
