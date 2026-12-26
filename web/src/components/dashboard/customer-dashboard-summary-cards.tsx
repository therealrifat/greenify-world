import type { LucideIcon } from "lucide-react";
import {
  CalendarClock,
  CircleCheckBig,
  ClipboardList,
  Clock3,
  Scale,
  Wallet,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/request-pickup";

type SummaryCard = {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
};

type CustomerDashboardSummaryCardsProps = {
  totalRequests: number;
  pendingRequests: number;
  scheduledPickups: number;
  completedCollections: number;
  totalWasteCollectedKg: number;
  totalAmountPaid: number;
};

function formatKg(value: number) {
  return `${Number(value.toFixed(2)).toLocaleString()} kg`;
}

export function CustomerDashboardSummaryCards({
  totalRequests,
  pendingRequests,
  scheduledPickups,
  completedCollections,
  totalWasteCollectedKg,
  totalAmountPaid,
}: CustomerDashboardSummaryCardsProps) {
  const cards: SummaryCard[] = [
    {
      title: "Total Requests",
      value: String(totalRequests),
      description: "All pickup requests you have made",
      icon: ClipboardList,
    },
    {
      title: "Pending Requests",
      value: String(pendingRequests),
      description: "Requests waiting for review",
      icon: Clock3,
    },
    {
      title: "Scheduled Pickups",
      value: String(scheduledPickups),
      description: "Pickups with a confirmed schedule",
      icon: CalendarClock,
    },
    {
      title: "Completed Collections",
      value: String(completedCollections),
      description: "Collections finished successfully",
      icon: CircleCheckBig,
    },
    {
      title: "Total Waste Collected",
      value: formatKg(totalWasteCollectedKg),
      description: "Actual waste collected so far",
      icon: Scale,
    },
    {
      title: "Total Amount Paid",
      value: `৳ ${Number(formatCurrency(totalAmountPaid)).toLocaleString()}`,
      description: "Amount paid for completed pickups",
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
