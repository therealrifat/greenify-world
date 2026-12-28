"use client";

import type { ReactNode } from "react";
import { Cell, Pie, PieChart } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

// Each category gets its own clearly different color (no similar greens).
export const CATEGORY_COLORS: Record<string, string> = {
  Plastic: "#2563EB", // blue
  Paper: "#D97706", // amber
  Glass: "#0891B2", // cyan
  Metal: "#7C3AED", // violet
  Organic: "#16A34A", // green
  Electronics: "#DB2777", // pink
};

// Green = recovered for recycling, orange = not recovered.
export const RECOVERY_COLORS: Record<string, string> = {
  Recycled: "#16A34A", // green
  "Non-Recycled": "#EA580C", // orange
};

const FALLBACK_COLORS = [
  "#2563EB",
  "#D97706",
  "#0891B2",
  "#7C3AED",
  "#16A34A",
  "#DB2777",
  "#EA580C",
];

export function getColor(
  colors: Record<string, string>,
  label: string,
  index: number,
) {
  return colors[label] ?? FALLBACK_COLORS[index % FALLBACK_COLORS.length];
}

export function formatKg(value: number) {
  return `${value.toLocaleString()} kg`;
}

export function getShare(value: number, total: number) {
  return total > 0 ? Math.round((value / total) * 100) : 0;
}

export function formatKgWithShare(value: number, total: number) {
  return `${formatKg(value)} (${getShare(value, total)}%)`;
}

export type DonutItem = {
  label: string;
  weightKg: number;
  color: string;
};

function buildPieConfig(items: DonutItem[]): ChartConfig {
  return Object.fromEntries(
    items.map((item) => [item.label, { label: item.label, color: item.color }]),
  );
}

export function ChartCard({
  title,
  description,
  config,
  footer,
  children,
}: {
  title: string;
  description: string;
  config: ChartConfig;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="min-h-[240px] w-full">
          {children}
        </ChartContainer>
        {footer ? <div className="mt-4">{footer}</div> : null}
      </CardContent>
    </Card>
  );
}

function DonutLegend({ items, total }: { items: DonutItem[]; total: number }) {
  return (
    <ul className="grid gap-2 text-xs sm:grid-cols-2">
      {items.map((item) => (
        <li
          key={item.label}
          className="flex items-center justify-between gap-2 rounded-md border px-2.5 py-1.5"
        >
          <span className="flex items-center gap-2 font-medium">
            <span
              className="size-3 shrink-0 rounded-sm"
              style={{ backgroundColor: item.color }}
            />
            {item.label}
          </span>
          <span className="text-muted-foreground tabular-nums">
            {formatKg(item.weightKg)}{" "}
            <span className="font-semibold text-foreground">
              ({getShare(item.weightKg, total)}%)
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function DonutChartCard({
  title,
  description,
  data,
  colors,
}: {
  title: string;
  description: string;
  data: { label: string; weightKg: number }[];
  colors: Record<string, string>;
}) {
  const items: DonutItem[] = data.map((item, index) => ({
    ...item,
    color: getColor(colors, item.label, index),
  }));
  const total = items.reduce((sum, item) => sum + item.weightKg, 0);
  const colorByLabel = new Map(items.map((item) => [item.label, item.color]));

  return (
    <ChartCard
      title={title}
      description={description}
      config={buildPieConfig(items)}
      footer={<DonutLegend items={items} total={total} />}
    >
      <PieChart>
        <Pie
          data={items}
          dataKey="weightKg"
          nameKey="label"
          innerRadius={52}
          outerRadius={82}
          paddingAngle={2}
          stroke="var(--background)"
          strokeWidth={2}
        >
          {items.map((item) => (
            <Cell key={item.label} fill={item.color} />
          ))}
        </Pie>
        <text
          x="50%"
          y="46%"
          textAnchor="middle"
          dominantBaseline="middle"
          className="fill-foreground text-sm font-semibold"
        >
          {formatKg(total)}
        </text>
        <text
          x="50%"
          y="56%"
          textAnchor="middle"
          dominantBaseline="middle"
          className="fill-muted-foreground text-xs"
        >
          Total collected
        </text>
        <ChartTooltip
          content={
            <ChartTooltipContent
              hideLabel
              formatter={(value, name) => (
                <div className="flex w-full items-center justify-between gap-4">
                  <span className="flex items-center gap-2">
                    <span
                      className="size-2.5 shrink-0 rounded-[2px]"
                      style={{
                        backgroundColor:
                          colorByLabel.get(String(name)) ?? "currentColor",
                      }}
                    />
                    <span className="text-muted-foreground">{String(name)}</span>
                  </span>
                  <span className="font-mono font-medium tabular-nums">
                    {formatKgWithShare(Number(value), total)}
                  </span>
                </div>
              )}
            />
          }
        />
      </PieChart>
    </ChartCard>
  );
}
