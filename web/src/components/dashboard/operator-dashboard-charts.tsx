"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  XAxis,
  YAxis,
} from "recharts";
import { TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "cn";

import {
  ChartCard,
  DonutChartCard,
  formatKg,
  formatKgWithShare,
  CATEGORY_COLORS,
  getColor,
} from "@/components/dashboard/dashboard-chart-parts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type {
  CollectionStatisticPoint,
  MonthlyCollectedWeightPoint,
  OperatorCategoryWeightPoint,
  OperatorDashboardData,
} from "@/lib/demo/operator-dashboard-data";

const COLLECTION_STATUS_COLORS: Record<string, string> = {
  New: "#0EA5E9", // sky
  Scheduled: "#F59E0B", // amber
  Collected: "#8B5CF6", // violet
  Completed: "#16A34A", // green
};

function CollectionStatisticsChart({ data }: { data: CollectionStatisticPoint[] }) {
  const items = data.map((item, index) => ({
    ...item,
    fill: getColor(COLLECTION_STATUS_COLORS, item.status, index),
  }));
  const config: ChartConfig = Object.fromEntries(
    items.map((item) => [item.status, { label: item.status, color: item.fill }]),
  );

  return (
    <ChartCard
      title="Collection Statistics"
      description="Assigned requests grouped by current progress"
      config={config}
    >
      <BarChart data={items} margin={{ left: -12, right: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="status" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} tickMargin={8} allowDecimals={false} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Bar dataKey="count" radius={4}>
          {items.map((item) => (
            <Cell key={item.status} fill={item.fill} />
          ))}
        </Bar>
      </BarChart>
    </ChartCard>
  );
}

function WasteCategoryChart({ data }: { data: OperatorCategoryWeightPoint[] }) {
  return (
    <DonutChartCard
      title="Waste Category Distribution"
      description="Collected weight by waste category — each color is one category"
      data={data.map((item) => ({
        label: item.category,
        weightKg: item.weightKg,
      }))}
      colors={CATEGORY_COLORS}
    />
  );
}

function TrendBadge({ changePercent, month }: { changePercent: number; month: string }) {
  const isUp = changePercent >= 0;
  const Icon = isUp ? TrendingUp : TrendingDown;

  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1 rounded-full px-2.5 py-1",
        isUp
          ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300"
          : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300",
      )}
    >
      <Icon />
      {Math.abs(changePercent).toFixed(1)}% vs {month}
    </Badge>
  );
}

function TotalCollectedWeightChart({
  data,
}: {
  data: MonthlyCollectedWeightPoint[];
}) {
  const totalWeightKg = data.reduce((sum, item) => sum + item.weightKg, 0);
  const averageWeightKg =
    data.length > 0 ? Math.round(totalWeightKg / data.length) : 0;
  const previous = data.length >= 2 ? data[data.length - 2] : null;
  const latest = data.length >= 1 ? data[data.length - 1] : null;
  const changePercent =
    previous && previous.weightKg > 0 && latest
      ? ((latest.weightKg - previous.weightKg) / previous.weightKg) * 100
      : null;
  const peak = data.reduce<MonthlyCollectedWeightPoint | null>(
    (best, point) => (!best || point.weightKg > best.weightKg ? point : best),
    null,
  );
  const config = {
    weightKg: { label: "Collected weight", color: "var(--chart-1)" },
  } satisfies ChartConfig;

  return (
    <Card className="bg-gradient-to-br from-card via-card to-emerald-50/40 dark:to-emerald-950/20">
      <CardHeader className="gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <CardTitle>Total Collected Waste Weight</CardTitle>
            <CardDescription>Monthly recycling collection trend</CardDescription>
          </div>
          {changePercent !== null && previous ? (
            <TrendBadge changePercent={changePercent} month={previous.month} />
          ) : null}
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-3xl font-semibold tracking-tight tabular-nums">
              {formatKg(totalWeightKg)}
            </p>
            <p className="text-xs text-muted-foreground">
              Collected across the last {data.length} months
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-sm">
            <div className="space-y-0.5">
              <p className="text-xs text-muted-foreground">Monthly average</p>
              <p className="font-medium tabular-nums">{formatKg(averageWeightKg)}</p>
            </div>
            {peak ? (
              <div className="space-y-0.5">
                <p className="text-xs text-muted-foreground">Peak month</p>
                <p className="font-medium tabular-nums">
                  {peak.month} · {formatKg(peak.weightKg)}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <ChartContainer config={config} className="h-[220px] w-full">
          <AreaChart data={data} margin={{ left: 4, right: 12, top: 12 }}>
            <defs>
              <linearGradient
                id="collectedWeightGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="var(--color-weightKg)"
                  stopOpacity={0.45}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-weightKg)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="4 4" />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value: number) => `${value} kg`}
            />
            <ChartTooltip
              cursor={{ stroke: "var(--color-weightKg)", strokeDasharray: "4 4" }}
              content={
                <ChartTooltipContent
                  indicator="dot"
                  formatter={(value) =>
                    formatKgWithShare(Number(value), totalWeightKg)
                  }
                />
              }
            />
            <Area
              dataKey="weightKg"
              type="natural"
              stroke="var(--color-weightKg)"
              strokeWidth={2.5}
              fill="url(#collectedWeightGradient)"
              activeDot={{
                r: 5,
                strokeWidth: 2,
                stroke: "var(--background)",
                fill: "var(--color-weightKg)",
              }}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

export function OperatorDashboardCharts({ data }: { data: OperatorDashboardData }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <CollectionStatisticsChart data={data.collectionStatistics} />
      <WasteCategoryChart data={data.wasteCategoryDistribution} />
      <div className="lg:col-span-2">
        <TotalCollectedWeightChart data={data.monthlyCollectedWeight} />
      </div>
    </div>
  );
}
