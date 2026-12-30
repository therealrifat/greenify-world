"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Leaf, Sprout } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { BrandLogo } from "@/components/brand-logo";
import { cn } from "@/lib/utils";

const floatingLeaves = [
  { className: "left-[6%] top-[16%] text-primary/25", delay: 0, size: "size-7", duration: 6, x: 8 },
  { className: "right-[8%] top-[18%] text-accent/35", delay: 0.8, size: "size-10", duration: 7, x: -10 },
  { className: "left-[12%] bottom-[16%] text-secondary/25", delay: 1.2, size: "size-6", duration: 5.8, x: 12 },
  { className: "right-[14%] bottom-[14%] text-primary/20", delay: 0.4, size: "size-9", duration: 7.5, x: -8 },
  { className: "left-[22%] top-[62%] text-accent/20 hidden lg:block", delay: 1.8, size: "size-5", duration: 6.2, x: 6 },
  { className: "right-[24%] top-[34%] text-primary/15 hidden lg:block", delay: 0.2, size: "size-6", duration: 6.8, x: -6 },
];

export function createStatusVariants(reduceMotion: boolean | null) {
  const easeOut = [0.22, 1, 0.36, 1] as const;

  return {
    fadeUp: {
      hidden: {
        opacity: 0,
        y: reduceMotion ? 0 : 28,
        filter: reduceMotion ? "blur(0px)" : "blur(6px)",
      },
      show: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.7, ease: easeOut },
      },
    },
    pop: {
      hidden: {
        opacity: 0,
        y: reduceMotion ? 0 : 40,
        scale: reduceMotion ? 1 : 0.85,
      },
      show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { type: "spring" as const, stiffness: 120, damping: 14 },
      },
    },
  };
}

export function StatusPageAction({
  children,
  reduceMotion,
}: {
  children: ReactNode;
  reduceMotion: boolean | null;
}) {
  return (
    <motion.div
      whileHover={reduceMotion ? undefined : { y: -3, scale: 1.01 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
    >
      {children}
    </motion.div>
  );
}

type StatusPageShellProps = {
  codeVisual: ReactNode;
  badge?: string;
  eyebrow: string;
  title: ReactNode;
  description: string;
  actions: ReactNode;
  footer?: ReactNode;
  tone?: "primary" | "alert";
  variant?: "page" | "embedded";
};

export function StatusPageShell({
  codeVisual,
  badge,
  eyebrow,
  title,
  description,
  actions,
  footer,
  tone = "primary",
  variant = "page",
}: StatusPageShellProps) {
  const reduceMotion = useReducedMotion();
  const { fadeUp } = createStatusVariants(reduceMotion);
  const isAlert = tone === "alert";
  const embedded = variant === "embedded";

  return (
    <main
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-background px-4",
        embedded ? "min-h-[70svh] py-14 sm:py-16" : "min-h-svh py-16",
      )}
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,color-mix(in_oklab,var(--primary)_14%,transparent),transparent_42%),radial-gradient(circle_at_80%_75%,color-mix(in_oklab,var(--accent)_18%,transparent),transparent_30%),radial-gradient(circle_at_20%_80%,color-mix(in_oklab,var(--primary)_10%,transparent),transparent_28%)]" />
        <motion.div
          aria-hidden="true"
          className={cn(
            "absolute top-[12%] left-1/2 size-80 -translate-x-1/2 rounded-full blur-3xl",
            isAlert ? "bg-destructive/10" : "bg-primary/10",
          )}
          animate={reduceMotion ? undefined : { scale: [1, 1.12, 1], opacity: [0.45, 0.75, 0.45] }}
          transition={reduceMotion ? undefined : { duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden="true"
          className="absolute -bottom-10 right-[8%] size-72 rounded-full bg-accent/15 blur-3xl"
          animate={reduceMotion ? undefined : { scale: [1, 1.15, 1], x: [0, -18, 0], y: [0, -10, 0] }}
          transition={reduceMotion ? undefined : { duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden="true"
          className="absolute left-[8%] top-[55%] size-56 rounded-full bg-secondary/10 blur-3xl"
          animate={reduceMotion ? undefined : { scale: [1, 1.1, 1], y: [0, 14, 0] }}
          transition={reduceMotion ? undefined : { duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--border)_45%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--border)_45%,transparent)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_82%)]" />
      </div>

      {floatingLeaves.map((leaf, index) => (
        <motion.div
          key={index}
          aria-hidden="true"
          className={cn("pointer-events-none absolute hidden sm:block", leaf.className)}
          animate={
            reduceMotion
              ? undefined
              : {
                  y: [0, -18, 0],
                  x: [0, leaf.x, 0],
                  rotate: [0, 14, -10, 0],
                  opacity: [0.55, 1, 0.55],
                }
          }
          transition={
            reduceMotion
              ? undefined
              : { duration: leaf.duration, delay: leaf.delay, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <Leaf className={leaf.size} />
        </motion.div>
      ))}

      <motion.div
        className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center"
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: reduceMotion ? 0 : 0.11, delayChildren: 0.06 } },
        }}
      >
        {!embedded ? (
          <motion.div variants={fadeUp}>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border bg-card/80 px-4 py-2 text-sm font-medium text-muted-foreground shadow-sm backdrop-blur transition-colors hover:text-foreground"
            >
              <BrandLogo className="size-7" />
              Greenify World
            </Link>
          </motion.div>
        ) : null}

        <motion.div
          variants={fadeUp}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium shadow-sm",
            embedded ? "mt-0" : "mt-8",
            isAlert
              ? "border-destructive/20 bg-destructive/8 text-destructive"
              : "border-primary/15 bg-primary/6 text-primary",
          )}
        >
          <motion.span
            animate={reduceMotion ? undefined : { rotate: [0, -10, 10, 0] }}
            transition={reduceMotion ? undefined : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex"
          >
            <Sprout className="size-4" />
          </motion.span>
          {badge ?? eyebrow}
        </motion.div>

        {codeVisual}

        <motion.p
          variants={fadeUp}
          className={cn(
            "mt-6 text-sm font-semibold uppercase tracking-[0.28em]",
            isAlert ? "text-destructive" : "text-primary",
          )}
        >
          {eyebrow}
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-foreground sm:text-5xl"
        >
          {title}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          {description}
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
        >
          {actions}
        </motion.div>

        {footer ? (
          <motion.p variants={fadeUp} className="mt-8 text-sm text-muted-foreground">
            {footer}
          </motion.p>
        ) : null}
      </motion.div>
    </main>
  );
}
