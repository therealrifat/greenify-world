"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { CategoryPicker } from "@/components/dashboard/category-picker";
import { CategoryPickerSkeleton } from "@/components/dashboard/category-picker-skeleton";
import { CategoryQuantityForm } from "@/components/dashboard/category-quantity-form";
import { PickupInformationForm } from "@/components/dashboard/pickup-information-form";
import { PickupStepper } from "@/components/dashboard/pickup-stepper";
import { ReviewRequest } from "@/components/dashboard/review-request";
import { Button } from "@/components/ui/button";
import { activeAreas, activeCategory } from "@/lib/api/customer";
import { addRequestPickup } from "@/lib/actions/customer";
import type { ServiceArea } from "@/lib/areas";
import { authClient } from "@/lib/auth-client";
import type { Category } from "@/lib/categories";
import { PICKUP_STEPS } from "@/lib/request-pickup-steps";
import { buildPickupRequestPayload } from "@/lib/request-pickup";
import type { PickupInformation } from "@/type/customer";

const CATEGORY_STEP = 0;
const QUANTITY_STEP = 1;
const PICKUP_INFO_STEP = 2;
const REVIEW_STEP = 3;

const INITIAL_PICKUP_INFO: PickupInformation = {
  address: "",
  areaId: "",
  pickupDate: "",
  timeSlot: "",
  instructions: "",
};

const RequestPickUp = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [areas, setAreas] = useState<ServiceArea[]>([]);
  const [isLoadingOptions, setIsLoadingOptions] = useState(true);
  const [step, setStep] = useState(CATEGORY_STEP);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [quantities, setQuantities] = useState<Record<string, string>>({});
  const [pickupInfo, setPickupInfo] =
    useState<PickupInformation>(INITIAL_PICKUP_INFO);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();
  const { data: session } = authClient.useSession();
  const userId = session?.user.id;

  useEffect(() => {
    let cancelled = false;

    async function fetchPickupOptions() {
      try {
        const [categoryResult, areaResult] = await Promise.all([
          activeCategory(),
          activeAreas(),
        ]);
        if (cancelled) return;
        setCategories(categoryResult);
        setAreas(areaResult);
      } catch (error) {
        console.error("Failed to load pickup options:", error);
        if (!cancelled) toast.error("Failed to load pickup options");
      } finally {
        if (!cancelled) setIsLoadingOptions(false);
      }
    }

    fetchPickupOptions();
    return () => {
      cancelled = true;
    };
  }, []);

  const selectedCategories = categories.filter((category) =>
    selectedIds.includes(category._id),
  );

  function handleQuantityChange(id: string, value: string) {
    setQuantities((current) => ({ ...current, [id]: value }));
  }

  async function handleSubmitRequest() {
    if (!userId) {
      toast.error("You must be signed in to submit a pickup request");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = buildPickupRequestPayload(
        selectedCategories,
        quantities,
        pickupInfo,
        areas,
        userId,
      );

      await addRequestPickup(payload);
      toast.success("Pickup request submitted successfully");
      router.push("/dashboard/requests");
    } catch (error) {
      console.error("Failed to submit pickup request:", error);
      toast.error("Failed to submit pickup request");
    } finally {
      setIsSubmitting(false);
    }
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

      {step === CATEGORY_STEP && (
        <div className="space-y-4">
          {isLoadingOptions ? (
            <CategoryPickerSkeleton />
          ) : categories.length === 0 ? (
            <div className="rounded-xl border bg-muted/20 px-6 py-10 text-center">
              <p className="text-sm font-medium">No active categories available</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Please check back later or contact support.
              </p>
            </div>
          ) : (
            <CategoryPicker
              categories={categories}
              selectedIds={selectedIds}
              onSelectionChange={setSelectedIds}
            />
          )}
          <div className="flex justify-end">
            <Button
              onClick={() => setStep(QUANTITY_STEP)}
              disabled={isLoadingOptions || selectedIds.length === 0}
            >
              Next: Estimated quantity
            </Button>
          </div>
        </div>
      )}

      {step === QUANTITY_STEP && (
        <CategoryQuantityForm
          categories={selectedCategories}
          quantities={quantities}
          onQuantityChange={handleQuantityChange}
          onBack={() => setStep(CATEGORY_STEP)}
          onNext={() => setStep(PICKUP_INFO_STEP)}
        />
      )}

      {step === PICKUP_INFO_STEP && (
        <PickupInformationForm
          value={pickupInfo}
          areas={areas}
          onChange={setPickupInfo}
          onBack={() => setStep(QUANTITY_STEP)}
          onNext={() => setStep(REVIEW_STEP)}
        />
      )}

      {step === REVIEW_STEP && (
        <ReviewRequest
          categories={selectedCategories}
          quantities={quantities}
          pickupInfo={pickupInfo}
          areas={areas}
          onBack={() => setStep(PICKUP_INFO_STEP)}
          onSubmit={handleSubmitRequest}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  );
};

export default RequestPickUp;
