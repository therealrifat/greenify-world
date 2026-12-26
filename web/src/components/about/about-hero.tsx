"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { CalendarCheck2, Leaf, Recycle, Scale, Sparkles } from "lucide-react";

import { HeroPickupCta } from "@/components/home/hero-pickup-cta";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1400&q=80";

const HIGHLIGHTS = [
  { icon: CalendarCheck2, label: "Book online anytime" },
  { icon: Scale, label: "Pay for recorded weight" },
  { icon: Recycle, label: "Responsible recovery" },
];

export function AboutHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-linear-to-br from-emerald-50 via-white to-lime-50/70 py-16 sm:py-20">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-16 size-72 rounded-full bg-emerald-300/25 blur-3xl"
        animate={reduceMotion ? undefined : { scale: [1, 1.15, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-6"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/85 px-3.5 py-1.5 text-xs font-semibold tracking-widest text-emerald-700 uppercase shadow-sm">
            <Sparkles className="size-3.5 text-emerald-600" />
            About Greenify World
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Making waste collection{" "}
            <span className="bg-linear-to-r from-emerald-600 to-lime-600 bg-clip-text text-transparent">
              simpler and more accountable
            </span>
          </h1>
          <p className="text-base leading-7 text-muted-foreground sm:text-lg">
            Greenify World is a smart waste management platform that brings
            households, businesses, collectors, and administrators together.
            From booking a pickup to weighing the collection and logging
            recycling outcomes, every step is clear and traceable.
          </p>

          <ul className="grid gap-2.5 sm:grid-cols-2">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2.5 rounded-xl border border-emerald-100 bg-white/80 px-3.5 py-2.5 text-sm font-medium text-foreground/90 shadow-sm"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                  <Icon className="size-4" />
                </span>
                {label}
              </li>
            ))}
          </ul>

          <div className="pt-1">
            <HeroPickupCta label="Request Pickup" className="h-11 px-6" />
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative aspect-4/3 overflow-hidden rounded-3xl bg-emerald-100 shadow-xl shadow-emerald-950/10 ring-1 ring-emerald-900/10">
            <Image
              src={HERO_IMAGE}
              alt="Recyclable materials being sorted at a recycling facility"
              fill
              unoptimized
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-emerald-950/45 via-transparent to-transparent" />
            <div className="absolute right-4 bottom-4 left-4 flex items-center gap-2 rounded-2xl bg-white/90 px-4 py-3 text-sm font-medium text-emerald-950 shadow-lg backdrop-blur">
              <Leaf className="size-5 shrink-0 text-emerald-700" />
              Simpler collection. Honest weights. Cleaner communities.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
