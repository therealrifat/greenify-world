"use client";

import { useState } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Sparkles } from "lucide-react";
import { cn } from "cn";

import { HeroPickupCta } from "@/components/home/hero-pickup-cta";
import { CategoryCollectionCard } from "@/components/categories/category-collection-card";
import { CategoryCollectionDetailsDialog } from "@/components/categories/category-collection-details-dialog";
import {
  categoryAnchorId,
  type CollectionCategory,
} from "@/components/categories/collection-category";
import { authClient } from "@/lib/auth-client";

type WasteCategoriesViewProps = {
  categories: CollectionCategory[];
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

export function WasteCategoriesView({
  categories,
  eyebrow = "Available for collection",
  title = "Active waste categories",
  description = "Every category below is currently open for pickup. Explore accepted items and per-kilogram rates before scheduling your collection.",
  className,
}: WasteCategoriesViewProps) {
  const reduceMotion = useReducedMotion();
  const { data: session } = authClient.useSession();
  const pickupHref = session?.user ? "/dashboard/request-pickup" : "/login";
  const [selectedCategory, setSelectedCategory] =
    useState<CollectionCategory | null>(null);

  const activeCategories = categories.filter(
    (category) => (category.status ?? "active") === "active",
  );

  return (
    <section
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

        {activeCategories.length > 0 ? (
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
            {activeCategories.map((category) => (
              <motion.div
                key={category._id}
                variants={reduceMotion ? undefined : CARD_VARIANTS}
                whileHover={reduceMotion ? undefined : { y: -6 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                id={categoryAnchorId(category.name)}
                className="h-full scroll-mt-24"
              >
                <CategoryCollectionCard
                  category={category}
                  pickupHref={pickupHref}
                  onViewDetails={setSelectedCategory}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="mt-12 rounded-2xl border border-dashed bg-muted/30 p-10 text-center">
            <p className="text-sm font-medium text-muted-foreground">
              No active waste categories are available for collection right now.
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
              Have materials ready for collection?
            </p>
            <p className="mt-1 text-sm text-emerald-100/80">
              Choose your category, estimate the quantity, and confirm a pickup
              slot in minutes.
            </p>
          </div>
          <HeroPickupCta label="Request Pickup" className="h-11 shrink-0 px-6" />
        </motion.div>
      </div>

      <CategoryCollectionDetailsDialog
        category={selectedCategory}
        pickupHref={pickupHref}
        onOpenChange={(open) => {
          if (!open) setSelectedCategory(null);
        }}
      />
    </section>
  );
}
