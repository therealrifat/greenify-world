"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ServiceArea } from "@/lib/areas";
import type { Category } from "@/lib/categories";
import {
  formatCurrency,
  getAreaName,
  getCategoryEstimate,
  getEstimatedCollectionFee,
  getQuantity,
} from "@/lib/request-pickup";
import type { PickupInformation } from "@/type/customer";

type ReviewRequestProps = {
  categories: Category[];
  quantities: Record<string, string>;
  pickupInfo: PickupInformation;
  areas: ServiceArea[];
  onBack: () => void;
  onSubmit: () => void;
  isSubmitting?: boolean;
};

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 py-2 sm:grid-cols-[11rem_1fr] sm:gap-4">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-sm font-medium">{value}</dd>
    </div>
  );
}

export function ReviewRequest({
  categories,
  quantities,
  pickupInfo,
  areas,
  onBack,
  onSubmit,
  isSubmitting = false,
}: ReviewRequestProps) {
  const total = getEstimatedCollectionFee(categories, quantities);
  const instructions = pickupInfo.instructions.trim();

  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold">Review request</h2>
        <p className="text-sm text-muted-foreground">
          Check your materials and pickup details before submitting.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Materials & estimated fee</CardTitle>
          <CardDescription>Based on the current demo prices.</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <div className="min-w-[34rem]">
            <div className="grid grid-cols-[1.6fr_1fr_1fr_1fr] gap-3 border-b pb-2 text-xs font-medium text-muted-foreground">
              <span>Category</span>
              <span className="text-right">Quantity</span>
              <span className="text-right">Unit price</span>
              <span className="text-right">Collection fee</span>
            </div>

            {categories.map((category) => (
              <div
                key={category._id}
                className="grid grid-cols-[1.6fr_1fr_1fr_1fr] gap-3 border-b py-2.5 text-sm last:border-b-0"
              >
                <span className="font-medium">{category.name}</span>
                <span className="text-right">
                  {getQuantity(quantities, category._id)} kg
                </span>
                <span className="text-right">
                  {formatCurrency(category.pricePerKg)}/kg
                </span>
                <span className="text-right font-semibold">
                  {formatCurrency(getCategoryEstimate(category, quantities))}
                </span>
              </div>
            ))}

            <div className="flex items-center justify-between pt-3">
              <span className="font-medium">Estimated collection fee</span>
              <span className="text-lg font-semibold text-primary">
                {formatCurrency(total)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Pickup details</CardTitle>
          <CardDescription>Where and when we should collect.</CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="divide-y">
            <DetailRow
              label="Pickup address"
              value={pickupInfo.address.trim() || "—"}
            />
            <DetailRow
              label="City or area"
              value={getAreaName(areas, pickupInfo.areaId)}
            />
            <DetailRow
              label="Preferred date"
              value={pickupInfo.pickupDate || "—"}
            />
            <DetailRow
              label="Preferred time"
              value={pickupInfo.timeSlot || "—"}
            />
            {instructions.length > 0 && (
              <DetailRow
                label="Additional instructions"
                value={instructions}
              />
            )}
          </dl>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Button variant="outline" onClick={onBack} disabled={isSubmitting}>
          Back
        </Button>
        <Button onClick={onSubmit} disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit request"}
        </Button>
      </div>
    </section>
  );
}
