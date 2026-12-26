"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { Sparkles } from "lucide-react";
import { cn } from "cn";

import { HeroPickupCta } from "@/components/home/hero-pickup-cta";
import { ServiceCard } from "@/components/services/service-card";
import { getServicePresentation } from "@/components/services/service-icon-map";
import { authClient } from "@/lib/auth-client";
import type { Category } from "@/lib/categories";

type ServicesSectionProps = {
  categories: Category[];
  eyebrow?: string;
  title?: string;
  description?: string;
  className?: string;
};

const CARD_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function ServicesSection({
  categories,
  eyebrow = "Our Services",
  title = "Waste collection & recycling services",
  description = "Choose the materials you need collected. Each service includes scheduled doorstep pickup, verified weighing, and transparent per-kilogram pricing.",
  className,
}: ServicesSectionProps) {
  const reduceMotion = useReducedMotion();
  const { data: session } = authClient.useSession();
  const pickupHref = session?.user ? "/dashboard/request-pickup" : "/login";
  const activeCategories = categories.filter(
    (category) => category.status === "active",
  );
  const hasCategories = activeCategories.length > 0;

  return (
    <section
      id="services"
      className={cn("relative overflow-hidden bg-white py-16 sm:py-24", className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 size-80 rounded-full bg-emerald-200/25 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-2xl space-y-4 text-center"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-1.5 text-xs font-semibold tracking-widest text-emerald-700 uppercase">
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

        {hasCategories ? (
          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={
              reduceMotion
                ? undefined
                : { visible: { transition: { staggerChildren: 0.09 } } }
            }
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {activeCategories.map((category) => {
              const { icon, serviceDescription } =
                getServicePresentation(category);

              return (
                <motion.div
                  key={category._id}
                  variants={reduceMotion ? undefined : CARD_VARIANTS}
                  whileHover={reduceMotion ? undefined : { y: -6 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="h-full"
                >
                  <ServiceCard
                    category={category}
                    icon={icon}
                    serviceDescription={serviceDescription}
                    pickupHref={pickupHref}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <div className="mt-12 rounded-2xl border border-dashed bg-muted/30 p-10 text-center">
            <p className="text-sm font-medium text-muted-foreground">
              No active collection services available right now.
            </p>
          </div>
        )}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.15, ease: "easeOut" }}
          className="mt-14 flex flex-col items-center justify-between gap-4 rounded-2xl bg-linear-to-r from-emerald-900 via-emerald-800 to-teal-800 px-6 py-7 text-white shadow-lg shadow-emerald-950/15 sm:flex-row sm:px-10"
        >
          <div className="text-center sm:text-left">
            <p className="text-lg font-semibold">
              Ready to schedule a collection?
            </p>
            <p className="mt-1 text-sm text-emerald-100/80">
              Pick your materials, choose a time slot, and track your request end to end.
            </p>
          </div>
          <HeroPickupCta label="Request Pickup" className="h-11 shrink-0 px-6" />
        </motion.div>
      </div>
    </section>
  );
}
