"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { HelpCircle } from "lucide-react";
import { cn } from "cn";

import { HeroPickupCta } from "@/components/home/hero-pickup-cta";
import { FaqAccordionItem } from "@/components/home/faq-accordion-item";
import type { FaqItem } from "@/components/home/faq-content";

type FaqSectionProps = {
  items: FaqItem[];
  eyebrow?: string;
  title?: string;
  description?: string;
  className?: string;
};

export function FaqSection({
  items,
  eyebrow = "FAQ",
  title = "Frequently asked questions",
  description = "Everything you need to know about requesting a pickup, pricing, payment, and responsible recycling.",
  className,
}: FaqSectionProps) {
  const reduceMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section
      id="faq"
      className={cn("bg-white py-16 sm:py-24", className)}
    >
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-4 text-center"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-1.5 text-xs font-semibold tracking-widest text-emerald-700 uppercase">
            <HelpCircle className="size-3.5 text-emerald-600" />
            {eyebrow}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h2>
          <p className="text-base leading-7 text-muted-foreground">
            {description}
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          className="mt-12 space-y-3"
        >
          {items.map((item, index) => (
            <FaqAccordionItem
              key={item.id}
              item={item}
              index={index}
              isOpen={openId === item.id}
              onToggle={() =>
                setOpenId((previous) => (previous === item.id ? null : item.id))
              }
            />
          ))}
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
          className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-6 text-center sm:flex-row sm:justify-between sm:text-left"
        >
          <div>
            <p className="text-base font-semibold text-foreground">
              Ready to schedule a pickup?
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Submit a request in minutes and track every step in your dashboard.
            </p>
          </div>
          <HeroPickupCta label="Request a Pickup" className="h-10 shrink-0 px-5" />
        </motion.div>
      </div>
    </section>
  );
}
