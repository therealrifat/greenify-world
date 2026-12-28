"use client";

import Link from "next/link";
import { ArrowLeft, Home, Leaf, Recycle, Sprout } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { BrandLogo } from "@/components/brand-logo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const floatingLeaves = [
  { className: "left-[6%] top-[16%] text-primary/25", delay: 0, size: "size-7", duration: 6, x: 8 },
  { className: "right-[8%] top-[18%] text-accent/35", delay: 0.8, size: "size-10", duration: 7, x: -10 },
  { className: "left-[12%] bottom-[16%] text-secondary/25", delay: 1.2, size: "size-6", duration: 5.8, x: 12 },
  { className: "right-[14%] bottom-[14%] text-primary/20", delay: 0.4, size: "size-9", duration: 7.5, x: -8 },
  { className: "left-[22%] top-[62%] text-accent/20 hidden lg:block", delay: 1.8, size: "size-5", duration: 6.2, x: 6 },
  { className: "right-[24%] top-[34%] text-primary/15 hidden lg:block", delay: 0.2, size: "size-6", duration: 6.8, x: -6 },
];

const orbitDots = [
  { className: "bg-primary/70", size: "size-2.5", angle: 0 },
  { className: "bg-accent/80", size: "size-2", angle: 72 },
  { className: "bg-secondary/60", size: "size-2.5", angle: 144 },
  { className: "bg-primary/50", size: "size-1.5", angle: 216 },
  { className: "bg-accent/60", size: "size-2", angle: 288 },
];

export function NotFoundContent() {
  const reduceMotion = useReducedMotion();
  const easeOut = [0.22, 1, 0.36, 1] as const;

  const fadeUp = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 28, filter: reduceMotion ? "blur(0px)" : "blur(6px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.7, ease: easeOut },
    },
  };

  const pop = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 40, scale: reduceMotion ? 1 : 0.85 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring" as const, stiffness: 120, damping: 14 },
    },
  };

  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-background px-4 py-16">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,color-mix(in_oklab,var(--primary)_14%,transparent),transparent_42%),radial-gradient(circle_at_80%_75%,color-mix(in_oklab,var(--accent)_18%,transparent),transparent_30%),radial-gradient(circle_at_20%_80%,color-mix(in_oklab,var(--primary)_10%,transparent),transparent_28%)]" />
        <motion.div
          aria-hidden="true"
          className="absolute top-[12%] left-1/2 size-80 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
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
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        initial={false}
      >
        {!reduceMotion &&
          [
            { left: "18%", top: "28%", delay: 0, duration: 4.5 },
            { left: "76%", top: "64%", delay: 1.2, duration: 5.2 },
            { left: "68%", top: "24%", delay: 0.5, duration: 4.8 },
            { left: "28%", top: "74%", delay: 1.7, duration: 5.6 },
          ].map((dot, i) => (
            <motion.span
              key={i}
              className="absolute size-1.5 rounded-full bg-primary/35"
              style={{ left: dot.left, top: dot.top }}
              animate={{ y: [0, -20, 0], opacity: [0.2, 0.8, 0.2], scale: [1, 1.6, 1] }}
              transition={{ duration: dot.duration, delay: dot.delay, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
      </motion.div>

      <motion.div
        className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center"
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: reduceMotion ? 0 : 0.11, delayChildren: 0.06 } },
        }}
      >
        <motion.div variants={fadeUp}>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border bg-card/80 px-4 py-2 text-sm font-medium text-muted-foreground shadow-sm backdrop-blur transition-colors hover:text-foreground"
          >
            <BrandLogo className="size-7" />
            Greenify World
          </Link>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/6 px-4 py-1.5 text-sm font-medium text-primary shadow-sm"
        >
          <motion.span
            animate={reduceMotion ? undefined : { rotate: [0, -10, 10, 0] }}
            transition={reduceMotion ? undefined : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex"
          >
            <Sprout className="size-4" />
          </motion.span>
          Lost, but not wasted
        </motion.div>

        <motion.div variants={fadeUp} className="relative mt-6">
          <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 mx-auto h-32 w-80 -translate-y-1/2 rounded-full bg-primary/10 blur-2xl" />
          <div className="flex items-center justify-center gap-2 sm:gap-5">
            <motion.span
              variants={pop}
              className="text-[clamp(4.5rem,16vw,10rem)] font-black leading-none tracking-tighter text-foreground/90 drop-shadow-sm"
            >
              4
            </motion.span>

            <motion.div variants={pop} className="relative">
              <motion.div
                aria-hidden="true"
                className="absolute -inset-5 rounded-full border border-dashed border-primary/25 sm:-inset-7"
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={reduceMotion ? undefined : { duration: 22, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                aria-hidden="true"
                className="absolute -inset-5 sm:-inset-7"
                animate={reduceMotion ? undefined : { rotate: -360 }}
                transition={reduceMotion ? undefined : { duration: 14, repeat: Infinity, ease: "linear" }}
              >
                {orbitDots.map((dot) => (
                  <span
                    key={dot.angle}
                    className="absolute left-1/2 top-1/2"
                    style={{ transform: `rotate(${dot.angle}deg) translateY(calc(-50% - clamp(2.7rem, 8vw, 5.1rem)))` }}
                  >
                    <span className={cn("block rounded-full shadow-sm", dot.className, dot.size)} />
                  </span>
                ))}
              </motion.div>

              <motion.div
                className="relative flex size-[clamp(4.5rem,14vw,8.8rem)] items-center justify-center rounded-full border-4 border-primary/20 bg-card shadow-[0_0_0_10px_color-mix(in_oklab,var(--primary)_7%,transparent),0_20px_50px_-20px_color-mix(in_oklab,var(--primary)_45%,transparent)]"
                whileHover={reduceMotion ? undefined : { scale: 1.04, rotate: 6 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
              >
                <motion.div
                  aria-hidden="true"
                  className="absolute inset-1.5 rounded-full border border-primary/15"
                  animate={reduceMotion ? undefined : { scale: [1, 1.03, 1], opacity: [0.7, 1, 0.7] }}
                  transition={reduceMotion ? undefined : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="flex size-[72%] items-center justify-center rounded-full bg-gradient-to-br from-primary/15 via-primary/10 to-accent/15 text-primary"
                  animate={reduceMotion ? undefined : { rotate: [0, 360] }}
                  transition={reduceMotion ? undefined : { duration: 18, repeat: Infinity, ease: "linear" }}
                >
                  <motion.div
                    animate={reduceMotion ? undefined : { scale: [1, 1.08, 1] }}
                    transition={reduceMotion ? undefined : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Recycle className="size-[52%]" />
                  </motion.div>
                </motion.div>
                <motion.span
                  className="absolute -right-1 -top-1 flex size-7 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-md sm:size-9"
                  animate={reduceMotion ? undefined : { y: [0, -4, 0], rotate: [0, 10, 0] }}
                  transition={reduceMotion ? undefined : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Leaf className="size-3.5 sm:size-4" />
                </motion.span>
                <motion.span
                  className="absolute -bottom-1 -left-1 flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md sm:size-8"
                  animate={reduceMotion ? undefined : { y: [0, 4, 0], rotate: [0, -10, 0] }}
                  transition={reduceMotion ? undefined : { duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                >
                  <Sprout className="size-3 sm:size-3.5" />
                </motion.span>
              </motion.div>
            </motion.div>

            <motion.span
              variants={pop}
              className="text-[clamp(4.5rem,16vw,10rem)] font-black leading-none tracking-tighter text-foreground/90 drop-shadow-sm"
            >
              4
            </motion.span>
          </div>
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="mt-6 text-sm font-semibold uppercase tracking-[0.28em] text-primary"
        >
          Page not found
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-foreground sm:text-5xl"
        >
          This page got{" "}
          <motion.span
            className="bg-gradient-to-r from-primary via-accent to-secondary bg-[length:200%_auto] bg-clip-text text-transparent"
            animate={reduceMotion ? undefined : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={reduceMotion ? undefined : { duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            recycled
          </motion.span>
          .
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          The link may be broken, or the page may have been moved to a cleaner place.
          Let&apos;s get you back to something green.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <motion.div whileHover={reduceMotion ? undefined : { y: -3, scale: 1.01 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }}>
            <Link
              href="/"
              className={cn(buttonVariants({ size: "lg" }), "w-full gap-2 shadow-lg shadow-primary/20 sm:w-auto")}
            >
              <Home className="size-4" />
              Back to home
            </Link>
          </motion.div>
          <motion.div whileHover={reduceMotion ? undefined : { y: -3, scale: 1.01 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }}>
            <Link
              href="/dashboard"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full gap-2 bg-background/70 backdrop-blur sm:w-auto")}
            >
              <ArrowLeft className="size-4" />
              Go to dashboard
            </Link>
          </motion.div>
        </motion.div>

        <motion.p variants={fadeUp} className="mt-8 text-sm text-muted-foreground">
          Or explore{" "}
          <Link href="/waste-categories" className="font-medium text-primary underline-offset-4 hover:underline">
            waste categories
          </Link>{" "}
          and{" "}
          <Link href="/services" className="font-medium text-primary underline-offset-4 hover:underline">
            our services
          </Link>
          .
        </motion.p>
      </motion.div>
    </main>
  );
}

