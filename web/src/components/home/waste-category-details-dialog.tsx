"use client";

import Image from "next/image";
import { Recycle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { Category } from "@/lib/categories";

type WasteCategoryDetailsDialogProps = {
  category: Category | null;
  onOpenChange: (open: boolean) => void;
};

export function WasteCategoryDetailsDialog({
  category,
  onOpenChange,
}: WasteCategoryDetailsDialogProps) {
  return (
    <Dialog open={category !== null} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        {category ? (
          <>
            <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-emerald-50">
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
                <Badge variant="secondary" className="capitalize">
                  {category.status}
                </Badge>
              </div>
              <DialogDescription className="text-sm leading-6">
                {category.description}
              </DialogDescription>
            </DialogHeader>

            <div className="rounded-xl border bg-muted/30 px-4 py-3 text-sm">
              <p className="text-muted-foreground">Collection rate</p>
              <p className="mt-0.5 font-semibold text-foreground">
                ৳ {category.pricePerKg} per kg
              </p>
            </div>

            <DialogFooter>
              <DialogClose render={<Button type="button" variant="outline" />}>
                Close
              </DialogClose>
            </DialogFooter>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
