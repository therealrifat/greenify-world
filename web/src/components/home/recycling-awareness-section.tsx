"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import {
  BookOpen,
  Cpu,
  Droplets,
  Leaf,
  PackageOpen,
  Recycle,
  ShoppingBag,
  Sparkles,
  Sprout,
  type LucideIcon,
} from "lucide-react";
import { cn } from "cn";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type {
  AwarenessFact,
  AwarenessIconName,
  AwarenessTip,
} from "@/components/home/recycling-awareness-content";

const ICONS: Record<AwarenessIconName, LucideIcon> = {
  sort: PackageOpen,
  rinse: Droplets,
  reuse: ShoppingBag,
  ewaste: Cpu,
  compost: Sprout,
  guide: BookOpen,
};

type RecyclingAwarenessSectionProps = {
  tips: AwarenessTip[];
  facts: AwarenessFact[];
  slogans: string[];
  eyebrow?: string;
  title?: string;
  description?: string;
  className?: string;
};

const CARD_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function RecyclingAwarenessSection({
  tips,
  facts,
  slogans,
  eyebrow = "Recycling Awareness",
  title = "Small habits, lasting impact",
  description = "Better recycling starts with everyday choices. Learn simple ways to keep materials clean, safe, and ready for a second life.",
  className,
}: RecyclingAwarenessSectionProps) {
  const reduceMotion = useReducedMotion();
  const [factIndex, setFactIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentFact = facts[factIndex % Math.max(facts.length, 1)];

  useEffect(() => {
    if (reduceMotion || isPaused || facts.length <= 1) return;

    const timer = window.setInterval(() => {
      setFactIndex((previous) => (previous + 1) % facts.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [reduceMotion, isPaused, facts.length]);

  return (
    <section
      id="recycling-awareness"
      className={cn(
        "relative overflow-hidden bg-linear-to-b from-emerald-50/60 via-white to-lime-50/40 py-16 sm:py-24",
        className,
      )}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-16 size-72 rounded-full bg-emerald-300/20 blur-3xl"
        animate={reduceMotion ? undefined : { scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 bottom-16 hidden text-emerald-300/60 lg:block"
        animate={reduceMotion ? undefined : { y: [0, -16, 0], rotate: [0, 12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <Leaf className="size-14" />
      </motion.div>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-2xl space-y-4 text-center"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-widest text-emerald-700 uppercase shadow-sm backdrop-blur">
            <Sparkles className="size-3.5 text-emerald-600" />
            {eyebrow}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h2>
          <p className="text-base leading-7 text-muted-foreground">
            {description}
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={
              reduceMotion
                ? undefined
                : { visible: { transition: { staggerChildren: 0.09 } } }
            }
            className="grid gap-5 sm:grid-cols-2 lg:col-span-8"
          >
            {tips.map((tip) => {
              const Icon = ICONS[tip.icon];

              return (
                <motion.div
                  key={tip.title}
                  variants={reduceMotion ? undefined : CARD_VARIANTS}
                  whileHover={reduceMotion ? undefined : { y: -6 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                >
                  <Card className="group h-full border-emerald-100/90 bg-card/95 shadow-sm transition-colors hover:border-primary/40 hover:shadow-lg hover:shadow-emerald-900/10">
                    <CardHeader className="gap-3 pb-2">
                      <motion.div
                        whileHover={reduceMotion ? undefined : { rotate: -8, scale: 1.1 }}
                        className="flex size-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-700 ring-1 ring-emerald-500/20 transition-colors group-hover:bg-emerald-600 group-hover:text-white"
                      >
                        <Icon className="size-5" />
                      </motion.div>
                      <CardTitle className="text-base font-semibold transition-colors group-hover:text-primary">
                        {tip.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm leading-6 text-muted-foreground">
                        {tip.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.aside
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.15, ease: "easeOut" }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-900 p-6 text-white shadow-xl shadow-emerald-950/20 lg:col-span-4"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full bg-lime-400/15 blur-3xl"
            />

            <div className="relative space-y-5">
              <motion.div
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                className="flex size-16 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur"
              >
                <Recycle className="size-9 text-lime-300" />
              </motion.div>

              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-widest text-lime-300 uppercase">
                  Did you know?
                </p>
                <div className="relative min-h-[104px]">
                  <AnimatePresence mode="wait">
                    {currentFact ? (
                      <motion.p
                        key={currentFact.id}
                        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="text-lg leading-7 font-medium text-white"
                      >
                        {currentFact.text}
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {facts.length > 1 ? (
              <div className="relative mt-6 flex items-center gap-2">
                {facts.map((fact, index) => (
                  <button
                    key={fact.id}
                    type="button"
                    onClick={() => setFactIndex(index)}
                    aria-label={`Show awareness fact ${index + 1}`}
                    aria-current={index === factIndex ? "true" : undefined}
                    className={cn(
                      "h-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-950",
                      index === factIndex
                        ? "w-7 bg-lime-300"
                        : "w-2 bg-white/35 hover:bg-white/60",
                    )}
                  />
                ))}
              </div>
            ) : null}
          </motion.aside>
        </div>
      </div>

      {slogans.length > 0 ? (
        <div className="relative mt-14 overflow-hidden border-y border-emerald-100 bg-white/70 py-4">
          <motion.div
            aria-hidden="true"
            className="flex w-max"
            animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center gap-8 pr-8">
                {slogans.map((slogan) => (
                  <span
                    key={`${copy}-${slogan}`}
                    className="inline-flex items-center gap-3 text-sm font-semibold tracking-wide text-emerald-800/80 uppercase"
                  >
                    <Recycle className="size-4 text-emerald-500" />
                    {slogan}
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      ) : null}
    </section>
  );
}
