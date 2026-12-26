"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

type HeroPickupCtaProps = {
  label?: string;
  className?: string;
};

export function HeroPickupCta({
  label = "Request Waste Pickup",
  className,
}: HeroPickupCtaProps) {
  const { data: session, isPending } = authClient.useSession();
  const href = session?.user ? "/dashboard/request-pickup" : "/login";

  return (
    <Button
      size="lg"
      className={cn("h-10 px-5", className)}
      aria-disabled={isPending}
      render={<Link href={href} />}
    >
      {label}
      <ArrowRight />
    </Button>
  );
}
