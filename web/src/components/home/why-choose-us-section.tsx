import { Sparkles } from "lucide-react";
import { cn } from "cn";

import { BenefitCard } from "@/components/home/benefit-card";
import { RevealOnScroll } from "@/components/home/reveal-on-scroll";
import type { PlatformBenefit } from "@/components/home/why-choose-us-content";

type WhyChooseUsSectionProps = {
  benefits: PlatformBenefit[];
  eyebrow?: string;
  title?: string;
  titleAccent?: string;
  description?: string;
  className?: string;
};

function renderAccentedTitle(title: string, accent?: string) {
  if (!accent) return title;
  const index = title.lastIndexOf(accent);
  if (index < 0) return title;

  return (
    <>
      {title.slice(0, index)}
      <span className="bg-linear-to-r from-emerald-600 to-lime-600 bg-clip-text text-transparent">
        {accent}
      </span>
      {title.slice(index + accent.length)}
    </>
  );
}

export function WhyChooseUsSection({
  benefits,
  eyebrow = "Why Choose Us",
  title = "A smarter way to manage waste",
  titleAccent = "manage waste",
  description = "Everything you need for simple collection, honest pricing, and meaningful recycling - built into one easy platform.",
  className,
}: WhyChooseUsSectionProps) {
  return (
    <section
      id="why-choose-us"
      className={cn(
        "relative overflow-hidden border-y border-emerald-100/80 bg-linear-to-b from-emerald-50/70 via-white to-emerald-50/60 py-16 sm:py-24",
        className,
      )}
    >
      <div aria-hidden="true" className="benefit-section-grid pointer-events-none absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-24 left-1/4 size-72 rounded-full bg-emerald-300/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-pulse-glow pointer-events-none absolute -right-20 bottom-0 size-80 rounded-full bg-lime-300/20 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-2xl space-y-4 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-widest text-emerald-700 uppercase shadow-sm backdrop-blur">
            <Sparkles className="size-3.5 text-emerald-600" />
            {eyebrow}
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            {renderAccentedTitle(title, titleAccent)}
          </h2>
          <p className="text-base leading-7 text-muted-foreground">
            {description}
          </p>
        </RevealOnScroll>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {benefits.map((benefit, index) => (
            <RevealOnScroll
              key={benefit.title}
              delayMs={index * 90}
              className="h-full"
            >
              <BenefitCard benefit={benefit} index={index} />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
