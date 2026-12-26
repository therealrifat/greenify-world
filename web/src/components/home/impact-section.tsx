"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { CheckCircle2, Leaf, ShieldCheck } from "lucide-react";
import { cn } from "cn";

import { ImpactCounter } from "@/components/home/impact-counter";
import type { ImpactStat } from "@/components/home/impact-content";

type ImpactSectionProps = {
  stats: ImpactStat[];
  commitments: string[];
  eyebrow?: string;
  title?: string;
  description?: string;
  className?: string;
};

const CARD_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export function ImpactSection({
  stats,
  commitments,
  eyebrow = "Our Impact",
  title = "Built for measurable progress",
  description = "Every pickup is tracked, weighed, and accounted for so you can see the difference your recycling habits make.",
  className,
}: ImpactSectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="impact"
      className={cn(
        "relative overflow-hidden bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-950 py-16 text-white sm:py-24",
        className,
      )}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 size-80 rounded-full bg-lime-400/15 blur-3xl"
        animate={reduceMotion ? undefined : { scale: [1, 1.18, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 size-80 rounded-full bg-emerald-400/15 blur-3xl"
        animate={reduceMotion ? undefined : { x: [0, 24, 0], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-2xl space-y-4 text-center"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-widest text-lime-300 uppercase backdrop-blur">
            <Leaf className="size-3.5" />
            {eyebrow}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="text-base leading-7 text-emerald-100/80">
            {description}
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={
            reduceMotion
              ? undefined
              : { visible: { transition: { staggerChildren: 0.1 } } }
          }
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.id}
              variants={reduceMotion ? undefined : CARD_VARIANTS}
              whileHover={reduceMotion ? undefined : { y: -6 }}
              className="rounded-2xl border border-white/15 bg-white/8 p-6 shadow-lg shadow-emerald-950/20 backdrop-blur transition-colors hover:border-lime-300/40 hover:bg-white/12"
            >
              <ImpactCounter
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                className="block text-4xl font-bold tracking-tight text-lime-300 sm:text-5xl"
              />
              <p className="mt-3 text-base font-semibold text-white">
                {stat.label}
              </p>
              <p className="mt-2 text-sm leading-6 text-emerald-100/75">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {commitments.length > 0 ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="mt-10 overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur sm:px-8"
          >
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-lime-300">
                <ShieldCheck className="size-4" />
                Our promise
              </span>
              {commitments.map((commitment) => (
                <span
                  key={commitment}
                  className="inline-flex items-center gap-2 text-sm text-emerald-50/90"
                >
                  <CheckCircle2 className="size-4 text-lime-300" />
                  {commitment}
                </span>
              ))}
            </div>
            <motion.div
              aria-hidden="true"
              className="mt-5 h-1 rounded-full bg-linear-to-r from-emerald-400 via-lime-300 to-teal-300"
              initial={reduceMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              style={{ originX: 0 }}
            />
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
