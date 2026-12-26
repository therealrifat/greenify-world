import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Leaf, Sparkles, type LucideIcon } from "lucide-react";
import { cn } from "cn";

import { HeroPickupCta } from "@/components/home/hero-pickup-cta";
import { HomeHeroBanner } from "@/components/home/home-hero-banner";
import { Button } from "@/components/ui/button";

export type HeroStat = {
  value: string;
  label: string;
};

export type HeroHighlight = {
  icon: LucideIcon;
  label: string;
};

export type SiteHeroProps = {
  eyebrow?: string;
  heading: string;
  headingAccent?: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  servicesHref?: string;
  pickupCta?: ReactNode;
  highlights?: HeroHighlight[];
  stats?: HeroStat[];
  footnote?: string;
  className?: string;
};

export const DEFAULT_HERO_HIGHLIGHTS: HeroHighlight[] = [];

export function SiteHero({
  eyebrow = "Smart Waste Collection & Recycling Platform",
  heading,
  headingAccent,
  description,
  imageSrc,
  imageAlt,
  servicesHref = "/services",
  pickupCta,
  highlights = DEFAULT_HERO_HIGHLIGHTS,
  stats = [],
  footnote,
  className,
}: SiteHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-linear-to-br from-emerald-950 via-emerald-900 to-green-800 text-white",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(132,204,22,0.35), transparent 45%), radial-gradient(circle at 80% 10%, rgba(34,197,94,0.35), transparent 40%), linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "auto, auto, 48px 48px, 48px 48px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-emerald-400/10 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-emerald-100 uppercase backdrop-blur">
              <Sparkles className="size-3.5 text-lime-300" />
              {eyebrow}
            </div>

            <div className="space-y-5">
              <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
                {heading}{" "}
                {headingAccent ? (
                  <span className="bg-linear-to-r from-lime-300 to-emerald-300 bg-clip-text text-transparent">
                    {headingAccent}
                  </span>
                ) : null}
              </h1>
              <p className="max-w-xl text-base leading-7 text-emerald-100/90 sm:text-lg">
                {description}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              {pickupCta ?? (
                <HeroPickupCta className="border border-white/15 bg-lime-300 text-emerald-950 hover:bg-lime-200" />
              )}
              <Button
                variant="outline"
                size="lg"
                className="h-11 border-white/25 bg-white/5 px-6 text-sm font-semibold text-white hover:bg-white/15 hover:text-white"
                render={<Link href={servicesHref} />}
              >
                Explore Services
                <ArrowUpRight />
              </Button>
            </div>

            {highlights.length > 0 ? (
              <div className="grid gap-3 pt-1 sm:grid-cols-3">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-3.5 py-3 backdrop-blur"
                    >
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-lime-300">
                        <Icon className="size-4" />
                      </div>
                      <p className="text-xs font-medium text-white sm:text-sm">
                        {item.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            ) : null}

            {stats.length > 0 ? (
              <div className="grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
                {stats.map((stat) => (
                  <div key={stat.label} className="space-y-1">
                    <p className="text-xl font-semibold text-white sm:text-2xl">
                      {stat.value}
                    </p>
                    <p className="text-xs text-emerald-100/75 sm:text-sm">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}

            {footnote ? (
              <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-200/90">
                <Leaf className="size-4 text-lime-300" />
                {footnote}
              </div>
            ) : null}
          </div>

          <HomeHeroBanner imageSrc={imageSrc} imageAlt={imageAlt} />
        </div>
      </div>
    </section>
  );
}
