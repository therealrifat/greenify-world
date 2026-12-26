import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Recycle, type LucideIcon } from "lucide-react";
import { cn } from "cn";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { Category } from "@/lib/categories";

type ServiceCardProps = {
  category: Category;
  icon: LucideIcon;
  serviceDescription: string;
  pickupHref: string;
};

export function ServiceCard({
  category,
  icon: Icon,
  serviceDescription,
  pickupHref,
}: ServiceCardProps) {
  const isActive = category.status === "active";

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl bg-card [--card-spacing:--spacing(4)] shadow-lg shadow-emerald-950/10 ring-1 ring-foreground/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/15">
      <div className="relative aspect-16/10 overflow-hidden bg-emerald-50">
        {category.imageUrl ? (
          <Image
            src={category.imageUrl}
            alt={`${category.name} collection service`}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-linear-to-br from-emerald-50 to-lime-100 text-emerald-700">
            <Recycle className="size-14" />
          </div>
        )}

        <div className="absolute top-3 left-3 flex size-11 items-center justify-center rounded-xl bg-white/95 text-emerald-700 shadow-md ring-1 ring-emerald-100 backdrop-blur transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
          <Icon className="size-5" />
        </div>

        <Badge
          className={cn(
            "absolute top-3 right-3 gap-1.5 border-0 px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase shadow-md",
            isActive ? "bg-emerald-600 text-white" : "bg-slate-500 text-white",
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
        <CardTitle className="text-lg font-semibold transition-colors group-hover:text-primary">
          {category.name} Collection
        </CardTitle>
        <span className="w-fit rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
          ৳ {category.pricePerKg} / kg
        </span>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-2">
        <p className="text-sm font-medium text-foreground/85">
          {category.description}
        </p>
        <p className="text-sm leading-6 text-muted-foreground">
          {serviceDescription}
        </p>
      </CardContent>

      <CardFooter className="shrink-0">
        <Button
          size="sm"
          className="w-full"
          render={<Link href={pickupHref} />}
        >
          Request Pickup
          <ArrowRight />
        </Button>
      </CardFooter>
    </div>
  );
}
