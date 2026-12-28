"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

import {
  ChartCard,
  DonutChartCard,
  CATEGORY_COLORS,
  RECOVERY_COLORS,
} from "@/components/dashboard/dashboard-chart-parts";
import {
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type {
  AdminDashboardData,
  CategoryWeightPoint,
  MonthlyRequestPoint,
  MonthlyRevenuePoint,
  RequestStatusPoint,
  WasteRecoveryPoint,
} from "@/lib/demo/admin-dashboard-data";

function formatBdt(value: number) {
  return `৳${value.toLocaleString()}`;
}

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

export function AdminDashboardCharts({ data }: { data: AdminDashboardData }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <MonthlyRequestsChart data={data.monthlyCollectionRequests} />
      <MonthlyRevenueChart data={data.monthlyRevenue} />
      <WasteCategoryChart data={data.wasteCategoryDistribution} />
      <RecycledVsNonRecycledChart data={data.recycledVsNonRecycled} />
      <RequestStatusChart data={data.requestStatusDistribution} />
    </div>
  );
}
