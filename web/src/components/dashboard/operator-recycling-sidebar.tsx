"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatRequestId } from "@/lib/pickup-request-format";
import { formatWeight } from "@/lib/recycling";
import type { RecyclingRecord } from "@/type/customer";

type OperatorRecyclingSidebarProps = {
  records: RecyclingRecord[];
  selectedId: string;
  onSelect: (id: string) => void;
};

export function OperatorRecyclingSidebar({
  records,
  selectedId,
  onSelect,
}: OperatorRecyclingSidebarProps) {
  return (
    <Card className="h-full">
      <CardHeader className="gap-2 border-b">
        <CardTitle>Collections</CardTitle>
        <p className="text-sm text-muted-foreground">
          {records.length} collections
        </p>
      </CardHeader>
      <CardContent className="p-0" aria-label="Recycling collections">
        <div className="grid grid-cols-[auto_1fr_auto] gap-3 border-b bg-muted/40 px-4 py-3 text-xs font-medium text-muted-foreground">
          <span>Id</span>
          <span>Name</span>
          <span className="text-right">Total weight</span>
        </div>
        <div
          role="tablist"
          aria-orientation="vertical"
          className="max-h-[360px] overflow-y-scroll"
        >
          {records.map((record) => {
            const isSelected = record._id === selectedId;

            return (
              <button
                key={record._id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelect(record._id)}
                className={[
                  "grid w-full grid-cols-[auto_1fr_auto] items-center gap-3 border-b px-4 py-3 text-left text-sm transition-colors last:border-b-0 hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  isSelected ? "bg-primary/10 font-medium" : "",
                ].join(" ")}
              >
                <span className="font-mono text-xs text-muted-foreground">
                  {formatRequestId(record._id)}
                </span>
                <span className="truncate">{record.customerName}</span>
                <span className="text-right">
                  {formatWeight(record.actualTotalWeight)} kg
                </span>
              </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
