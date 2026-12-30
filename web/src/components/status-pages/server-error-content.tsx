"use client";

import Link from "next/link";
import { ArrowLeft, Leaf, RefreshCw, RotateCcw, Sprout } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  createStatusVariants,
  StatusPageAction,
  StatusPageShell,
} from "./status-page-shell";

type ServerErrorContentProps = {
  onRetry?: () => void;
  variant?: "page" | "embedded";
};

export function ServerErrorContent({
  onRetry,
  variant = "page",
}: ServerErrorContentProps) {
  const reduceMotion = useReducedMotion();
  const { pop } = createStatusVariants(reduceMotion);

  const handleRetry = () => {
    if (onRetry) {
      onRetry();
      return;
    }
    window.location.reload();
  };

  return (
    <StatusPageShell
      badge="Even green loops hit a bump"
      eyebrow="Server error 500"
      tone="alert"
      variant={variant}
      title={
        <>
          Something went{" "}
          <motion.span
            className="bg-gradient-to-r from-primary via-accent to-secondary bg-[length:200%_auto] bg-clip-text text-transparent"
            animate={reduceMotion ? undefined : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={reduceMotion ? undefined : { duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            off cycle
          </motion.span>
          .
        </>
      }
      description="Our recycling loop ran into an unexpected error. Give it another try — your request will be right back on track."
      codeVisual={
        <motion.div variants={pop} className="relative mt-6">
          <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 mx-auto h-32 w-80 -translate-y-1/2 rounded-full bg-destructive/10 blur-2xl" />
          <div className="flex items-center justify-center gap-2 sm:gap-5">
            <motion.span
              variants={pop}
              className="text-[clamp(4.5rem,16vw,10rem)] font-black leading-none tracking-tighter text-foreground/90 drop-shadow-sm"
            >
              5
            </motion.span>

            <motion.div variants={pop} className="relative">
              <motion.div
                aria-hidden="true"
                className="absolute -inset-5 rounded-full border border-dashed border-primary/25 sm:-inset-7"
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={reduceMotion ? undefined : { duration: 26, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="relative flex size-[clamp(4.5rem,14vw,8.8rem)] items-center justify-center rounded-full border-4 border-primary/20 bg-card shadow-[0_0_0_10px_color-mix(in_oklab,var(--primary)_7%,transparent),0_20px_50px_-20px_color-mix(in_oklab,var(--primary)_45%,transparent)]"
                whileHover={reduceMotion ? undefined : { scale: 1.04, rotate: 6 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
              >
                <motion.div
                  aria-hidden="true"
                  className="absolute inset-1.5 rounded-full border border-primary/15"
                  animate={reduceMotion ? undefined : { scale: [1, 1.04, 1], opacity: [0.65, 1, 0.65] }}
                  transition={reduceMotion ? undefined : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="flex size-[72%] items-center justify-center rounded-full bg-gradient-to-br from-primary/15 via-primary/10 to-accent/15 text-primary"
                  animate={
                    reduceMotion
                      ? undefined
                      : { rotate: [0, -18, 18, 0], scale: [1, 1.06, 1] }
                  }
                  transition={reduceMotion ? undefined : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <RefreshCw className="size-[52%]" />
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
              0
            </motion.span>
          </div>
        </motion.div>
      }
      actions={
        <>
          <StatusPageAction reduceMotion={reduceMotion}>
            <button
              type="button"
              onClick={handleRetry}
              className={cn(
                buttonVariants({ size: "lg" }),
                "w-full gap-2 shadow-lg shadow-primary/20 sm:w-auto",
              )}
            >
              <RotateCcw className="size-4" />
              Try again
            </button>
          </StatusPageAction>
          <StatusPageAction reduceMotion={reduceMotion}>
            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "w-full gap-2 bg-background/70 backdrop-blur sm:w-auto",
              )}
            >
              <ArrowLeft className="size-4" />
              Back to home
            </Link>
          </StatusPageAction>
        </>
      }
      footer={
        <>
          If this keeps happening, head back to{" "}
          <Link href="/services" className="font-medium text-primary underline-offset-4 hover:underline">
            our services
          </Link>{" "}
          or try again in a moment.
        </>
      }
    />
  );
}
