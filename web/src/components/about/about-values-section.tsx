"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import {
  ClipboardCheck,
  Leaf,
  Scale,
  Users,
  type LucideIcon,
} from "lucide-react";

import { RevealOnScroll } from "@/components/home/reveal-on-scroll";

type AboutValue = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const ABOUT_VALUES: AboutValue[] = [
  {
    icon: Scale,
    title: "Transparency",
    description:
      "Published per-kilogram rates, an estimate before you submit, and a final fee based on the actual weight collected.",
  },
  {
    icon: ClipboardCheck,
    title: "Accountability",
    description:
      "Every request moves through documented stages with clear ownership from admin approval to operator collection.",
  },
  {
    icon: Leaf,
    title: "Responsible recovery",
    description:
      "Materials are sorted and recorded with recyclable and non-recyclable breakdowns to keep valuable resources in use.",
  },
  {
    icon: Users,
    title: "Community first",
    description:
      "Convenient online booking and dependable service areas make it easier for everyone to participate.",
  },
];

const CARD_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function AboutValuesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-y border-emerald-100/80 bg-linear-to-b from-emerald-50/70 via-white to-emerald-50/60 py-16 sm:py-24">
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-24 left-1/4 size-72 rounded-full bg-emerald-300/25 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-2xl space-y-4 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-widest text-emerald-700 uppercase shadow-sm backdrop-blur">
            <Leaf className="size-3.5 text-emerald-600" />
            What guides us
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Values behind every pickup
          </h2>
          <p className="text-base leading-7 text-muted-foreground">
            Our platform is designed around four commitments that shape how we
            serve customers and handle the materials we collect.
          </p>
        </RevealOnScroll>

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={
            reduceMotion
              ? undefined
              : { visible: { transition: { staggerChildren: 0.09 } } }
          }
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {ABOUT_VALUES.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              variants={reduceMotion ? undefined : CARD_VARIANTS}
              whileHover={reduceMotion ? undefined : { y: -6 }}
              className="rounded-2xl bg-card [--card-spacing:--spacing(4)] p-6 shadow-md shadow-emerald-950/5 ring-1 ring-foreground/10 transition-shadow hover:shadow-lg"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
