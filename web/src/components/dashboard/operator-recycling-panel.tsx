"use client";

import { useState } from "react";

import { OperatorRecyclingDetailsCard } from "@/components/dashboard/operator-recycling-details-card";
import { OperatorRecyclingSidebar } from "@/components/dashboard/operator-recycling-sidebar";
import { Card, CardContent } from "@/components/ui/card";
import type { RecyclingCenterOption, RecyclingRecord } from "@/type/customer";

type OperatorRecyclingPanelProps = {
  records: RecyclingRecord[];
  centers: RecyclingCenterOption[];
};

export function OperatorRecyclingPanel({
  records,
  centers,
}: OperatorRecyclingPanelProps) {
  const [selectedId, setSelectedId] = useState(records[0]?._id ?? "");
  const selectedRecord =
    records.find((record) => record._id === selectedId) ?? records[0];

  if (records.length === 0 || !selectedRecord) {
    return (
      <Card>
        <CardContent className="py-10 text-center text-sm text-muted-foreground">
          No recycling collections available.
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
      <OperatorRecyclingSidebar
        records={records}
        selectedId={selectedRecord._id}
        onSelect={setSelectedId}
      />
      <OperatorRecyclingDetailsCard record={selectedRecord} centers={centers} />
    </div>
  );
}
