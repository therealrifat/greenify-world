import Image from "next/image";
import { ArrowRight, Recycle } from "lucide-react";
import { cn } from "cn";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { Category } from "@/lib/categories";

type WasteCategoryCarouselCardProps = {
  category: Category;
  onLearnMore: (category: Category) => void;
};

export function WasteCategoryCarouselCard({
  category,
  onLearnMore,
}: WasteCategoryCarouselCardProps) {
  const isActive = category.status === "active";

  return (
    <div className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl bg-card [--card-spacing:--spacing(4)] shadow-lg shadow-emerald-950/10 ring-1 ring-foreground/10 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/15">
      <div className="relative aspect-4/3 overflow-hidden bg-emerald-50">
        {category.imageUrl ? (
          <Image
            src={category.imageUrl}
            alt={`${category.name} waste category`}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-linear-to-br from-emerald-50 to-lime-100 text-emerald-700">
            <Recycle className="size-12" />
          </div>
        )}
        <Badge
          className={cn(
            "absolute top-3 left-3 gap-1.5 border-0 px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase shadow-md",
            isActive
              ? "bg-emerald-600 text-white"
              : "bg-slate-500 text-white",
          )}
        >
          <span
            className={cn(
              "size-1.5 rounded-full",
              isActive ? "bg-lime-300" : "bg-slate-200",
            )}
          />
          {category.status}
        </Badge>
      </div>

      <CardHeader className="gap-2">
        <CardTitle className="truncate text-lg font-semibold">
          {category.name}
        </CardTitle>
        <span className="w-fit rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
          ৳ {category.pricePerKg} / kg
        </span>
      </CardHeader>

      <CardContent className="flex-1">
        <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
          {category.description}
        </p>
      </CardContent>

      <CardFooter className="shrink-0">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="text-primary hover:bg-primary/10 hover:text-primary"
          onClick={() => onLearnMore(category)}
        >
          Learn More
          <ArrowRight />
        </Button>
      </CardFooter>
    </div>
  );
}
