"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Category } from "@/lib/categories";
import { formatCurrency, getQuantity } from "@/lib/request-pickup";

type CategoryQuantityFormProps = {
  categories: Category[];
  quantities: Record<string, string>;
  onQuantityChange: (id: string, value: string) => void;
  onBack: () => void;
  onNext: () => void;
};

export function CategoryQuantityForm({
  categories,
  quantities,
  onQuantityChange,
  onBack,
  onNext,
}: CategoryQuantityFormProps) {
  const rows = categories.map((category) => {
    const amount = getQuantity(quantities, category._id);
    return {
      category,
      amount,
      estimate: amount * category.pricePerKg,
    };
  });

  const total = rows.reduce((sum, row) => sum + row.estimate, 0);
  const canContinue = rows.length > 0 && rows.every((row) => row.amount > 0);

  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold">Estimated waste quantity</h2>
        <p className="text-sm text-muted-foreground">
          Enter how much of each selected material you expect to hand over.
        </p>
      </div>

      <Card>
        <CardContent className="space-y-3">
          {rows.map(({ category, estimate }) => (
            <div
              key={category._id}
              className="grid gap-2 rounded-lg border p-3 sm:grid-cols-[1fr_9rem_7rem] sm:items-center"
            >
              <div className="space-y-0.5">
                <p className="font-medium">{category.name}</p>
                <p className="text-sm text-muted-foreground">
                  ${category.pricePerKg}/kg
                </p>
              </div>

              <div className="space-y-1">
                <Label htmlFor={`quantity-${category._id}`}>Quantity (kg)</Label>
                <Input
                  id={`quantity-${category._id}`}
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  placeholder="0"
                  value={quantities[category._id] ?? ""}
                  onChange={(event) =>
                    onQuantityChange(category._id, event.target.value)
                  }
                />
              </div>

              <div className="text-right">
                <p className="text-xs text-muted-foreground">Estimate</p>
                <p className="font-semibold text-primary">
                  {formatCurrency(estimate)}
                </p>
              </div>
            </div>
          ))}
        </CardContent>
        <CardFooter className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Estimated total</span>
          <span className="text-lg font-semibold text-primary">
            {formatCurrency(total)}
          </span>
        </CardFooter>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onNext} disabled={!canContinue}>
          Next: Pickup information
        </Button>
      </div>

      {!canContinue && (
        <p className="text-xs text-muted-foreground">
          Enter a quantity greater than 0 for each selected category to continue.
        </p>
      )}
    </section>
  );
}
