import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Info, Recycle, Tag } from "lucide-react";
import { cn } from "cn";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  formatCollectionRate,
  type CollectionCategory,
} from "@/components/categories/collection-category";
import { getServicePresentation } from "@/components/services/service-icon-map";

type CategoryCollectionCardProps = {
  category: CollectionCategory;
  pickupHref: string;
  onViewDetails: (category: CollectionCategory) => void;
};

export function CategoryCollectionCard({
  category,
  pickupHref,
  onViewDetails,
}: CategoryCollectionCardProps) {
  const { icon: Icon } = getServicePresentation(category);
  const rate = formatCollectionRate(category.pricePerKg);
  const examples = category.acceptedExamples?.length
    ? category.acceptedExamples
    : null;
  const status = category.status ?? "active";

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl bg-card [--card-spacing:--spacing(4)] shadow-lg shadow-emerald-950/10 ring-1 ring-foreground/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/15">
      <div className="relative aspect-16/10 overflow-hidden bg-emerald-50">
        {category.imageUrl ? (
          <Image
            src={category.imageUrl}
            alt={`${category.name} waste collection`}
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
            status === "active"
              ? "bg-emerald-600 text-white"
              : "bg-slate-500 text-white",
          )}
        >
          <span className="size-1.5 rounded-full bg-lime-300" />
          {status}
        </Badge>
      </div>

      <CardHeader className="gap-2">
        <CardTitle className="text-lg font-semibold transition-colors group-hover:text-primary">
          {category.name}
        </CardTitle>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
          <Tag className="size-3" />
          {rate ?? "Rate on request"}
        </span>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-3">
        <p className="text-sm leading-6 text-muted-foreground">
          {category.description}
        </p>

        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wider text-foreground/80 uppercase">
            What we collect
          </p>
          {examples ? (
            <ul className="flex flex-wrap gap-1.5">
              {examples.map((example) => (
                <li
                  key={example}
                  className="inline-flex items-center gap-1 rounded-full border border-emerald-100 bg-emerald-50/70 px-2.5 py-1 text-xs text-emerald-900"
                >
                  <Check className="size-3 shrink-0 text-emerald-600" />
                  {example}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-muted-foreground">
              Accepted items follow the category description above.
            </p>
          )}
        </div>
      </CardContent>

      <CardFooter className="grid grid-cols-2 gap-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => onViewDetails(category)}
        >
          <Info />
          View Details
        </Button>
        <Button size="sm" render={<Link href={pickupHref} />}>
          Request Pickup
          <ArrowRight />
        </Button>
      </CardFooter>
    </div>
  );
}
