"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Layers, Wrench } from "lucide-react";

import { HeroPickupCta } from "@/components/home/hero-pickup-cta";
import { Button } from "@/components/ui/button";

export function AboutCtaSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-950 py-16 text-white sm:py-20">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 size-80 rounded-full bg-lime-400/15 blur-3xl"
        animate={reduceMotion ? undefined : { scale: [1, 1.18, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Ready to be part of a cleaner tomorrow?
          </h2>
          <p className="text-base leading-7 text-emerald-100/80">
            Book a pickup for your recyclables, explore the collection services
            we offer, or check which waste categories are currently active.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <HeroPickupCta label="Request Pickup" className="h-11 px-6" />
            <Button
              size="lg"
              variant="outline"
              className="h-11 border-white/30 bg-white/10 px-5 text-white hover:bg-white/20 hover:text-white"
              render={<Link href="/services" />}
            >
              <Wrench />
              Explore Services
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-11 border-white/30 bg-white/10 px-5 text-white hover:bg-white/20 hover:text-white"
              render={<Link href="/waste-categories" />}
            >
              <Layers />
              View Categories
              <ArrowRight />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
