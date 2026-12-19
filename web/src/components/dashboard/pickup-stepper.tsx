import { Check } from "lucide-react";
import { cn } from "cn";

import type { PickupStep } from "@/lib/request-pickup-steps";

type PickupStepperProps = {
  steps: PickupStep[];
  currentStep: number;
};

export function PickupStepper({ steps, currentStep }: PickupStepperProps) {
  return (
    <ol className="mx-auto flex w-full max-w-4xl items-start gap-2 overflow-x-auto pb-1">
      {steps.map((step, index) => {
        const isComplete = index < currentStep;
        const isActive = index === currentStep;

        return (
          <li
            key={step.id}
            aria-current={isActive ? "step" : undefined}
            className="flex min-w-0 flex-1 items-start gap-2"
          >
            <div className="flex flex-col items-center gap-1.5">
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                  isComplete && "border-primary bg-primary text-primary-foreground",
                  isActive && "border-primary bg-primary text-primary-foreground",
                  !isComplete &&
                    !isActive &&
                    "border-border bg-muted text-muted-foreground",
                )}
              >
                {isComplete ? <Check className="size-3.5" /> : index + 1}
              </span>
              <span
                className={cn(
                  "whitespace-nowrap text-center text-xs",
                  isActive ? "font-medium text-foreground" : "text-muted-foreground",
                )}
              >
                {step.title}
              </span>
            </div>
            {index < steps.length - 1 && (
              <span
                aria-hidden
                className={cn(
                  "mt-3.5 h-px flex-1",
                  isComplete ? "bg-primary" : "bg-border",
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
