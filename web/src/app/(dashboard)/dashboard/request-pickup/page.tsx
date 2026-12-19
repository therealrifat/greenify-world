"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { CategoryPicker } from "@/components/dashboard/category-picker";
import { CategoryQuantityForm } from "@/components/dashboard/category-quantity-form";
import { PickupStepper } from "@/components/dashboard/pickup-stepper";
import { DEMO_CATEGORIES } from "@/lib/categories";
import { PICKUP_STEPS } from "@/lib/request-pickup-steps";

const CATEGORY_STEP = 0;
const QUANTITY_STEP = 1;

const RequestPickUp = () => {
  const [step, setStep] = useState(CATEGORY_STEP);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [quantities, setQuantities] = useState<Record<string, string>>({});

  const selectedCategories = DEMO_CATEGORIES.filter((category) =>
    selectedIds.includes(category.id),
  );

  function handleQuantityChange(id: string, value: string) {
    setQuantities((current) => ({ ...current, [id]: value }));
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold">Request pickup</h1>
          <p className="text-muted-foreground">
            Follow the steps below to schedule a collection.
          </p>
        </div>

          <PickupStepper steps={PICKUP_STEPS} currentStep={step} />

      </div>

      {step === CATEGORY_STEP ? (
        <div className="space-y-4">
          <CategoryPicker
            categories={DEMO_CATEGORIES}
            selectedIds={selectedIds}
            onSelectionChange={setSelectedIds}
          />
          <div className="flex justify-end">
            <Button
              onClick={() => setStep(QUANTITY_STEP)}
              disabled={selectedIds.length === 0}
            >
              Next: Estimated quantity
            </Button>
          </div>
        </div>
      ) : (
        <CategoryQuantityForm
          categories={selectedCategories}
          quantities={quantities}
          onQuantityChange={handleQuantityChange}
          onBack={() => setStep(CATEGORY_STEP)}
          // TODO: open the pickup information step when it is implemented.
          onNext={() => undefined}
        />
      )}
    </div>
  );
};

export default RequestPickUp;
