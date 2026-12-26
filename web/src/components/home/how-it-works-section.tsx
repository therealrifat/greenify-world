import { ArrowRight, Route } from "lucide-react";
import { cn } from "cn";

import { HeroPickupCta } from "@/components/home/hero-pickup-cta";
import { ProcessStepCard } from "@/components/home/process-step-card";
import { RevealOnScroll } from "@/components/home/reveal-on-scroll";
import type { ProcessStep } from "@/components/home/how-it-works-content";

type HowItWorksSectionProps = {
  steps: ProcessStep[];
  eyebrow?: string;
  title?: string;
  description?: string;
  ctaLabel?: string;
  className?: string;
};

export function HowItWorksSection({
  steps,
  eyebrow = "How It Works",
  title = "From request to recycling in 5 simple steps",
  description = "Follow your waste from a quick online request all the way to verified sorting and recycling.",
  ctaLabel = "Request a Pickup",
  className,
}: HowItWorksSectionProps) {
  return (
    <section
      id="how-it-works"
      className={cn(
        "relative overflow-hidden bg-white py-16 sm:py-24",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="animate-pulse-glow pointer-events-none absolute -top-32 right-1/4 size-80 rounded-full bg-emerald-200/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -bottom-28 left-10 size-72 rounded-full bg-lime-200/20 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-2xl space-y-4 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-1.5 text-xs font-semibold tracking-widest text-emerald-700 uppercase">
            <Route className="size-3.5 text-emerald-600" />
            {eyebrow}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h2>
          <p className="text-base leading-7 text-muted-foreground">
            {description}
          </p>
          <div
            aria-hidden="true"
            className="animate-flow-shimmer mx-auto mt-5 h-1 w-28 rounded-full bg-linear-to-r from-emerald-300 via-lime-400 to-emerald-300"
          />
        </RevealOnScroll>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-7">
          {steps.map((step, index) => (
            <RevealOnScroll
              key={step.stepNumber}
              delayMs={index * 140}
              className="relative h-full"
            >
              <ProcessStepCard step={step} />
              {index < steps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -right-5 z-10 hidden size-8 -translate-y-1/2 items-center justify-center rounded-full border border-emerald-200 bg-white text-primary shadow-md shadow-emerald-500/15 xl:flex"
                >
                  <ArrowRight className="animate-step-arrow size-4" />
                </span>
              ) : null}
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll delayMs={steps.length * 90} className="mt-12 flex justify-center">
          <HeroPickupCta label={ctaLabel} className="h-11 px-6" />
        </RevealOnScroll>
      </div>
    </section>
  );
}
