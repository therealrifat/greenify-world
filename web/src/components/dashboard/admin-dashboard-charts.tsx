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

import {
  ChartCard,
  DonutChartCard,
  CATEGORY_COLORS,
  RECOVERY_COLORS,
  formatKg,
  getColor,
} from "@/components/dashboard/dashboard-chart-parts";
import {
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type {
  AdminDashboardData,
  AreaCollectionPoint,
  CategoryWeightPoint,
  MonthlyRequestPoint,
  MonthlyRevenuePoint,
  RequestStatusPoint,
  WasteRecoveryPoint,
} from "@/lib/demo/admin-dashboard-data";

function formatBdt(value: number) {
  return `৳${value.toLocaleString()}`;
}

const AREA_COLORS: Record<string, string> = {
  "Dhaka North": "#2563EB", // blue
  "Dhaka South": "#0EA5E9", // sky
  Mirpur: "#F59E0B", // amber
  Uttara: "#8B5CF6", // violet
  Dhanmondi: "#16A34A", // green
  Gulshan: "#EA580C", // orange
};

function formatStatus(status: string) {
  return status
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function MonthlyRequestsChart({ data }: { data: MonthlyRequestPoint[] }) {
  const config = {
    requests: { label: "Requests", color: "var(--chart-1)" },
  } satisfies ChartConfig;

  return (
    <ChartCard
      title="Monthly Collection Requests"
      description="Pickup requests created each month"
      config={config}
    >
      <BarChart data={data} margin={{ left: -12, right: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Bar dataKey="requests" fill="var(--color-requests)" radius={4} />
      </BarChart>
    </ChartCard>
  );
}

function MonthlyRevenueChart({ data }: { data: MonthlyRevenuePoint[] }) {
  const config = {
    revenue: { label: "Revenue", color: "var(--chart-2)" },
  } satisfies ChartConfig;

  return (
    <ChartCard
      title="Monthly Revenue"
      description="Collected revenue in BDT each month"
      config={config}
    >
      <AreaChart data={data} margin={{ left: 4, right: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value: number) => `${Math.round(value / 1000)}k`}
        />
        <ChartTooltip
          cursor={false}
          content={
            <ChartTooltipContent
              indicator="dot"
              formatter={(value) => formatBdt(Number(value))}
            />
          }
        />
        <Area
          dataKey="revenue"
          type="natural"
          fill="var(--color-revenue)"
          stroke="var(--color-revenue)"
          fillOpacity={0.25}
        />
      </AreaChart>
    </ChartCard>
  );
}

function WasteCategoryChart({ data }: { data: CategoryWeightPoint[] }) {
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

function RecycledVsNonRecycledChart({ data }: { data: WasteRecoveryPoint[] }) {
  return (
    <DonutChartCard
      title="Recycled vs Non-Recycled Waste"
      description="Green = recycled waste, orange = non-recycled waste"
      data={data}
      colors={RECOVERY_COLORS}
    />
  );
}

function RequestStatusChart({ data }: { data: RequestStatusPoint[] }) {
  const config = {
    count: { label: "Requests", color: "var(--chart-4)" },
  } satisfies ChartConfig;

  return (
    <ChartCard
      title="Collection Request Status Distribution"
      description="Requests grouped by current status"
      config={config}
    >
      <BarChart data={data} margin={{ left: -12, right: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="status"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          interval={0}
          tickFormatter={formatStatus}
          className="text-[10px]"
        />
        <YAxis tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip
          cursor={false}
          content={
            <ChartTooltipContent
              indicator="dot"
              labelFormatter={(label) =>
                typeof label === "string" ? formatStatus(label) : label
              }
            />
          }
        />
        <Bar dataKey="count" fill="var(--color-count)" radius={4} />
      </BarChart>
    </ChartCard>
  );
}

function AreaCollectionChart({ data }: { data: AreaCollectionPoint[] }) {
  const items = data.map((item, index) => ({
    ...item,
    fill: getColor(AREA_COLORS, item.area, index),
  }));

  const config = {
    collections: { label: "Collections", color: "var(--chart-1)" },
  } satisfies ChartConfig;

  return (
    <ChartCard
      title="Area-wise Collection Statistics"
      description="Collection requests by service area (hover for collected weight)"
      config={config}
    >
      <BarChart
        data={items}
        layout="vertical"
        margin={{ left: 8, right: 16 }}
      >
        <CartesianGrid horizontal={false} />
        <YAxis
          dataKey="area"
          type="category"
          tickLine={false}
          axisLine={false}
          width={88}
        />
        <XAxis dataKey="collections" type="number" tickLine={false} axisLine={false} />
        <ChartTooltip
          cursor={false}
          content={
            <ChartTooltipContent
              formatter={(value, _name, item) => {
                const row = item.payload as AreaCollectionPoint | undefined;
                const weight = row?.weightKg ?? 0;
                return (
                  <div className="flex w-full items-center justify-between gap-4">
                    <span className="text-muted-foreground">Collections</span>
                    <span className="font-mono font-medium tabular-nums">
                      {Number(value).toLocaleString()} ({formatKg(weight)})
                    </span>
                  </div>
                );
              }}
            />
          }
        />
        <Bar dataKey="collections" radius={4}>
          {items.map((item) => (
            <Cell key={item.area} fill={item.fill} />
          ))}
        </Bar>
      </BarChart>
    </ChartCard>
  );
}

export function AdminDashboardCharts({ data }: { data: AdminDashboardData }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <MonthlyRequestsChart data={data.monthlyCollectionRequests} />
      <MonthlyRevenueChart data={data.monthlyRevenue} />
      <WasteCategoryChart data={data.wasteCategoryDistribution} />
      <RecycledVsNonRecycledChart data={data.recycledVsNonRecycled} />
      <RequestStatusChart data={data.requestStatusDistribution} />
      <AreaCollectionChart data={data.areaCollectionStatistics} />
    </div>
  );
}
