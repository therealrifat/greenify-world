"use client";

import { motion, useReducedMotion } from "motion/react";
import { Eye, HeartHandshake, Target } from "lucide-react";

import { BrandLogo } from "@/components/brand-logo";

const MISSION_CARDS = [
  {
    icon: Target,
    title: "Our mission",
    description:
      "Make doorstep waste collection easy to request, fair to price, and simple to track so more materials are recovered instead of sent to landfill.",
  },
  {
    icon: Eye,
    title: "Our vision",
    description:
      "A cleaner, more responsible community where every household and business can see what happens to its waste after pickup.",
  },
];

export function AboutMissionSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-24">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-5"
        >
          <p className="text-xs font-semibold tracking-widest text-emerald-700 uppercase">
            Who we are
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Built to connect every step of the collection journey
          </h2>
          <p className="text-base leading-7 text-muted-foreground">
            Waste collection often means unclear pricing, missed pickups, and
            little visibility after the truck leaves. Greenify World replaces
            that with one platform where customers choose a category and time
            slot, administrators review and assign operators, and collection
            weights and recycling results are recorded against each request.
          </p>

          <div className="flex items-center gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4">
            <BrandLogo className="size-12 shrink-0" />
            <div className="space-y-1">
              <p className="flex items-center gap-1.5 text-sm font-semibold text-emerald-950">
                <HeartHandshake className="size-4 text-emerald-700" />
                Greenify World
              </p>
              <p className="text-sm text-muted-foreground">
                Simple to request. Easy to track. Better for the planet.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={
            reduceMotion
              ? undefined
              : { visible: { transition: { staggerChildren: 0.12 } } }
          }
          className="grid gap-5 sm:grid-cols-2"
        >
          {MISSION_CARDS.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              variants={
                reduceMotion
                  ? undefined
                  : { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }
              }
              className="rounded-2xl border border-emerald-100 bg-linear-to-br from-emerald-50/80 to-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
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
