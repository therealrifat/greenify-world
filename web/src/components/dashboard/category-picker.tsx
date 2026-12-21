"use client";

import { cn } from "cn";

import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import type { Category } from "@/lib/categories";

type CategoryPickerProps = {
  categories: Category[];
  selectedIds: string[];
  onSelectionChange: (ids: string[]) => void;
};

export function CategoryPicker({
  categories,
  selectedIds,
  onSelectionChange,
}: CategoryPickerProps) {
  function toggleCategory(id: string, checked: boolean) {
    onSelectionChange(
      checked
        ? [...selectedIds, id]
        : selectedIds.filter((selectedId) => selectedId !== id),
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Categories</h2>
        <p className="text-sm text-muted-foreground">
          {selectedIds.length} selected
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => {
          const isSelected = selectedIds.includes(category._id);

          return (
            <Label
              key={category._id}
              className="h-full cursor-pointer items-start gap-3"
            >
              <Checkbox
                checked={isSelected}
                onCheckedChange={(checked) =>
                  toggleCategory(category._id, checked)
                }
                aria-label={`Select ${category.name}`}
                className="mt-1"
              />
              <Card
                className={cn(
                  "h-full flex-1 transition-colors",
                  isSelected && "bg-accent/20 ring-2 ring-primary",
                )}
              >
                <CardContent className="space-y-1">
                  <CardTitle>{category.name}</CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                  <p className="pt-1 text-sm font-semibold text-primary">
                    ${category.pricePerKg}/kg
                  </p>
                </CardContent>
              </Card>
            </Label>
          );
        })}
      </div>
    </section>
  );
}
