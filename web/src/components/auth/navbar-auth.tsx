"use client";

import Link from "next/link";
import { LayoutDashboard, LoaderCircle } from "lucide-react";
import { cn } from "cn";

import { buttonVariants } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { getDashboardHref } from "@/lib/dashboard";
import { GuestAuthActions } from "@/components/auth/guest-auth-actions";
import { UserMenu } from "@/components/auth/user-menu";

export function NavbarAuth({
  role,
  onNavigate,
}: {
  role?: string | null;
  onNavigate?: () => void;
}) {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <div className="flex min-h-9 items-center justify-center" aria-label="Loading account">
        <LoaderCircle className="size-4 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!session?.user) {
    return <GuestAuthActions onNavigate={onNavigate} />;
  }

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
      <Link
        href={getDashboardHref(role ?? session.user.role)}
        onClick={onNavigate}
        className={cn(buttonVariants({ variant: "outline", size: "sm" }), "justify-center gap-2")}
      >
        <LayoutDashboard className="size-4" />
        Dashboard
      </Link>
      <UserMenu
        user={session.user}
        role={role ?? session.user.role}
        onNavigate={onNavigate}
      />
    </div>
  );
}
