"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, LogOut, UserRound } from "lucide-react";
import { cn } from "cn";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";
import { getProfileHref } from "@/lib/dashboard";

type UserMenuProps = {
  user: {
    name?: string | null;
    email?: string | null;
  };
  role?: string | null;
  onNavigate?: () => void;
};

export function UserMenu({ user, role, onNavigate }: UserMenuProps) {
  const [isSigningOut, setIsSigningOut] = useState(false);

  const displayName = user.name?.trim() || "Greenify user";
  const initial = displayName.charAt(0).toUpperCase();

  const handleSignOut = async () => {
    setIsSigningOut(true);
    onNavigate?.();

    try {
      await authClient.signOut({ callbackURL: "/login" });
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium transition-colors",
          "hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          "data-popup-open:bg-muted"
        )}
        aria-label="Open account menu"
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
          {initial}
        </span>
        <span className="hidden max-w-28 truncate sm:inline">{displayName}</span>
        <ChevronDown className="size-4 text-muted-foreground" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex flex-col gap-0.5">
            <span className="truncate text-sm font-medium text-foreground">{displayName}</span>
            <span className="truncate text-xs font-normal text-muted-foreground">
              {user.email ?? "No email on file"}
            </span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            render={<Link href={getProfileHref(role)} onClick={onNavigate} />}
            className="gap-2"
          >
            <UserRound />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem
            variant="destructive"
            onClick={handleSignOut}
            disabled={isSigningOut}
            className="gap-2"
          >
            <LogOut />
            {isSigningOut ? "Signing out..." : "Logout"}
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
