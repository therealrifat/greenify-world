"use client";

import Link from "next/link";
import { cn } from "cn";

import { buttonVariants } from "@/components/ui/button";

export function GuestAuthActions({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <Link
        href="/login"
        onClick={onNavigate}
        className={cn(buttonVariants({ variant: "outline", size: "sm" }), "justify-center")}
      >
        Login
      </Link>
      <Link
        href="/register"
        onClick={onNavigate}
        className={cn(buttonVariants({ size: "sm" }), "justify-center")}
      >
        Register
      </Link>
    </div>
  );
}
