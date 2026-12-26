"use client";

import { motion, useReducedMotion } from "motion/react";
import { Leaf, Recycle } from "lucide-react";

import { HeroPickupCta } from "@/components/home/hero-pickup-cta";

type ServicesHeaderProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
};

export function ServicesHeader({
  eyebrow = "Waste Management Services",
  title = "Simple, reliable collection for every material",
  description = "From household recyclables to e-waste and organics, Greenify World makes it easy to book a pickup, confirm the actual weight, and keep materials out of landfill.",
}: ServicesHeaderProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-linear-to-br from-emerald-50 via-white to-lime-50/70 py-16 sm:py-20">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-16 size-72 rounded-full bg-emerald-300/25 blur-3xl"
        animate={reduceMotion ? undefined : { scale: [1, 1.15, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 bottom-6 hidden text-emerald-300/70 lg:block"
        animate={reduceMotion ? undefined : { y: [0, -16, 0], rotate: [0, 12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <Leaf className="size-16" />
      </motion.div>

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-6"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/85 px-3.5 py-1.5 text-xs font-semibold tracking-widest text-emerald-700 uppercase shadow-sm">
            <Recycle className="size-3.5 text-emerald-600" />
            {eyebrow}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="text-base leading-7 text-muted-foreground sm:text-lg">
            {description}
          </p>
          <div className="flex justify-center pt-2">
            <HeroPickupCta label="Request Pickup" className="h-11 px-6" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
