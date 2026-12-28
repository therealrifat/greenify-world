import type { LucideIcon } from "lucide-react";
import {
  BellRing,
  CalendarClock,
  CircleCheckBig,
  ClipboardList,
  Scale,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { OperatorDashboardSummary } from "@/lib/demo/operator-dashboard-data";

type SummaryCard = {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
};

export function OperatorDashboardSummaryCards({
  summary,
}: {
  summary: OperatorDashboardSummary;
}) {
  const cards: SummaryCard[] = [
    {
      title: "Total Assigned Requests",
      value: summary.totalAssignedRequests.toLocaleString(),
      description: "All pickups assigned to you",
      icon: ClipboardList,
    },
    {
      title: "New Assigned Requests",
      value: summary.newAssignedRequests.toLocaleString(),
      description: "Recently assigned, not yet scheduled",
      icon: BellRing,
    },
    {
      title: "Scheduled Pickups",
      value: summary.scheduledPickups.toLocaleString(),
      description: "Confirmed pickup dates and time slots",
      icon: CalendarClock,
    },
    {
      title: "Collected Requests",
      value: summary.collectedRequests.toLocaleString(),
      description: "Waste collected, awaiting completion",
      icon: Scale,
    },
    {
      title: "Completed Requests",
      value: summary.completedRequests.toLocaleString(),
      description: "Collections finished successfully",
      icon: CircleCheckBig,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 pb-2">
              <div className="space-y-1">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {card.title}
                </CardTitle>
                <p className="text-2xl font-semibold">{card.value}</p>
              </div>
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{card.description}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
