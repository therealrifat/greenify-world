import type { LucideIcon } from "lucide-react";
import {
  CalendarClock,
  CircleCheckBig,
  ClipboardList,
  Clock3,
  Recycle,
  Scale,
  UserCog,
  Users,
  Wallet,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AdminDashboardSummary } from "@/lib/demo/admin-dashboard-data";

type SummaryCard = {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
};

function formatKg(value: number) {
  return `${value.toLocaleString()} kg`;
}

function formatBdt(value: number) {
  return `৳${value.toLocaleString()}`;
}

export function AdminDashboardSummaryCards({
  summary,
}: {
  summary: AdminDashboardSummary;
}) {
  const cards: SummaryCard[] = [
    {
      title: "Total Customers",
      value: summary.totalCustomers.toLocaleString(),
      description: "Registered customer accounts",
      icon: Users,
    },
    {
      title: "Total Operators",
      value: summary.totalOperators.toLocaleString(),
      description: "Active collection staff",
      icon: UserCog,
    },
    {
      title: "Total Collection Requests",
      value: summary.totalCollectionRequests.toLocaleString(),
      description: "All pickup requests received",
      icon: ClipboardList,
    },
    {
      title: "Pending Requests",
      value: summary.pendingRequests.toLocaleString(),
      description: "Waiting for review or payment",
      icon: Clock3,
    },
    {
      title: "Scheduled Pickups",
      value: summary.scheduledPickups.toLocaleString(),
      description: "Confirmed with an operator",
      icon: CalendarClock,
    },
    {
      title: "Completed Requests",
      value: summary.completedRequests.toLocaleString(),
      description: "Collections finished successfully",
      icon: CircleCheckBig,
    },
    {
      title: "Total Waste Collected",
      value: formatKg(summary.totalWasteCollectedKg),
      description: "Actual weight collected overall",
      icon: Scale,
    },
    {
      title: "Total Recycled Waste",
      value: formatKg(summary.totalRecycledWasteKg),
      description: "Waste recovered for recycling",
      icon: Recycle,
    },
    {
      title: "Total Revenue",
      value: formatBdt(summary.totalRevenue),
      description: "Collected payment total",
      icon: Wallet,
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
