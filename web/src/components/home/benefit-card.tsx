import { ArrowUpRight } from "lucide-react";
import { cn } from "cn";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { PlatformBenefit } from "@/components/home/why-choose-us-content";

const TONES = [
  {
    tile: "bg-emerald-500/10 text-emerald-700 ring-emerald-500/20 group-hover:bg-emerald-600 group-hover:text-white",
    bar: "from-emerald-400 via-lime-400 to-emerald-400",
  },
  {
    tile: "bg-teal-500/10 text-teal-700 ring-teal-500/20 group-hover:bg-teal-600 group-hover:text-white",
    bar: "from-teal-400 via-emerald-400 to-teal-400",
  },
  {
    tile: "bg-lime-500/10 text-lime-700 ring-lime-500/20 group-hover:bg-lime-600 group-hover:text-white",
    bar: "from-lime-400 via-emerald-400 to-lime-400",
  },
];

type BenefitCardProps = {
  benefit: PlatformBenefit;
  index?: number;
};

export function BenefitCard({ benefit, index = 0 }: BenefitCardProps) {
  const Icon = benefit.icon;
  const tone = TONES[index % TONES.length];

  return (
    <Card className="group relative h-full overflow-hidden border-border/80 bg-card/95 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl hover:shadow-emerald-900/10">
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100",
          tone.bar,
        )}
      />

      <CardHeader className="space-y-4 pb-3">
        <div className="flex items-start justify-between gap-3">
          <div
            className={cn(
              "relative flex size-12 items-center justify-center rounded-2xl ring-1 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6",
              tone.tile,
            )}
          >
            <Icon className="size-6 transition-transform duration-300 group-hover:scale-110" />
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl bg-current opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-20"
            />
          </div>
          <span className="text-xs font-semibold tracking-widest text-muted-foreground/50 tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <CardTitle className="text-lg font-semibold transition-colors group-hover:text-primary">
            {benefit.title}
          </CardTitle>
          <ArrowUpRight className="size-4 shrink-0 text-primary opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
        </div>
      </CardHeader>

      <CardContent>
        <p className="text-sm leading-6 text-muted-foreground">
          {benefit.description}
        </p>
      </CardContent>
    </Card>
  );
}
