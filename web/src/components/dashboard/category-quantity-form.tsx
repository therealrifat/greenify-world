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

type CategoryQuantityFormProps = {
  categories: Category[];
  quantities: Record<string, string>;
  onQuantityChange: (id: string, value: string) => void;
  onBack: () => void;
  onNext: () => void;
};

function parseQuantity(value: string) {
  const amount = Number(value);
  return Number.isFinite(amount) && amount > 0 ? amount : 0;
}

export function CategoryQuantityForm({
  categories,
  quantities,
  onQuantityChange,
  onBack,
  onNext,
}: CategoryQuantityFormProps) {
  const rows = categories.map((category) => {
    const amount = parseQuantity(quantities[category.id] ?? "");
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
              key={category.id}
              className="grid gap-2 rounded-lg border p-3 sm:grid-cols-[1fr_9rem_7rem] sm:items-center"
            >
              <div className="space-y-0.5">
                <p className="font-medium">{category.name}</p>
                <p className="text-sm text-muted-foreground">
                  ${category.pricePerKg}/kg
                </p>
              </div>

              <div className="space-y-1">
                <Label htmlFor={`quantity-${category.id}`}>Quantity (kg)</Label>
                <Input
                  id={`quantity-${category.id}`}
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  placeholder="0"
                  value={quantities[category.id] ?? ""}
                  onChange={(event) =>
                    onQuantityChange(category.id, event.target.value)
                  }
                />
              </div>

              <div className="text-right">
                <p className="text-xs text-muted-foreground">Estimate</p>
                <p className="font-semibold text-primary">
                  ${estimate.toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </CardContent>
        <CardFooter className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Estimated total</span>
          <span className="text-lg font-semibold text-primary">
            ${total.toFixed(2)}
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
