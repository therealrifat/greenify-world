"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

type HeroPickupCtaProps = {
  className?: string;
};

export function HeroPickupCta({ className }: HeroPickupCtaProps) {
  const { data: session, isPending } = authClient.useSession();
  const href = session?.user ? "/dashboard/request-pickup" : "/login";

  return (
    <Button
      size="lg"
      className={cn("h-10 px-5", className)}
      aria-disabled={isPending}
      render={<Link href={href} />}
    >
      Request Waste Pickup
      <ArrowRight />
    </Button>
  );
}
