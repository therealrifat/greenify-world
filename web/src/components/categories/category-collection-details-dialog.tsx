"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, CircleHelp, Recycle, Tag } from "lucide-react";
import { cn } from "cn";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  formatCollectionRate,
  type CollectionCategory,
} from "@/components/categories/collection-category";

type CategoryCollectionDetailsDialogProps = {
  category: CollectionCategory | null;
  pickupHref: string;
  onOpenChange: (open: boolean) => void;
};

export function CategoryCollectionDetailsDialog({
  category,
  pickupHref,
  onOpenChange,
}: CategoryCollectionDetailsDialogProps) {
  const rate = formatCollectionRate(category?.pricePerKg);
  const examples = category?.acceptedExamples ?? [];
  const status = category?.status ?? "active";

  return (
    <Dialog open={category !== null} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        {category ? (
          <>
            <div className="relative aspect-16/9 overflow-hidden rounded-xl bg-emerald-50">
              {category.imageUrl ? (
                <Image
                  src={category.imageUrl}
                  alt={`${category.name} waste category`}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, 512px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-linear-to-br from-emerald-50 to-lime-100 text-emerald-700">
                  <Recycle className="size-14" />
                </div>
              )}
            </div>

            <DialogHeader>
              <div className="flex items-center gap-2">
                <DialogTitle className="text-xl">{category.name}</DialogTitle>
                <Badge
                  variant="secondary"
                  className={cn(
                    status === "active"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "",
                    "capitalize",
                  )}
                >
                  {status}
                </Badge>
              </div>
              <DialogDescription className="text-sm leading-6">
                {category.description}
              </DialogDescription>
            </DialogHeader>

            <div className="rounded-xl border bg-muted/30 px-4 py-3 text-sm">
              <p className="flex items-center gap-1.5 text-muted-foreground">
                <Tag className="size-3.5" />
                Collection price per kilogram
              </p>
              <p className="mt-0.5 font-semibold text-foreground">
                {rate ?? "Rate on request"}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wider text-foreground/80 uppercase">
                Examples of accepted waste
              </p>
              {examples.length > 0 ? (
                <ul className="space-y-1.5">
                  {examples.map((example) => (
                    <li
                      key={example}
                      className="flex items-start gap-2 text-sm text-foreground/85"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CircleHelp className="mt-0.5 size-4 shrink-0" />
                  Accepted items follow the category description above. Contact
                  support for specific item questions.
                </p>
              )}
            </div>

            <DialogFooter>
              <DialogClose render={<Button type="button" variant="outline" />}>
                Close
              </DialogClose>
              <Button render={<Link href={pickupHref} />}>
                Request Pickup
                <ArrowRight />
              </Button>
            </DialogFooter>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
