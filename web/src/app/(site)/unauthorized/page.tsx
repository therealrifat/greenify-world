import Link from "next/link";
import { ArrowLeft, LayoutDashboard, ShieldAlert } from "lucide-react";
import { cn } from "cn";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getDashboardHref } from "@/lib/dashboard";
import { getServerUserRole, requireSession } from "@/lib/user";

export default async function UnauthorizedPage() {
  await requireSession();
  const role = await getServerUserRole();
  const dashboardHref = getDashboardHref(role);

  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <Card className="w-full max-w-md text-center">
        <CardHeader className="flex flex-col items-center text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <ShieldAlert className="size-7" />
          </span>
          <CardTitle className="text-2xl">Unauthorized access</CardTitle>
          <CardDescription>
            Your account doesn&apos;t have permission to open this dashboard.
            {role ? ` You can continue in your ${role} dashboard.` : ""}
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          If you believe you should have access, contact an administrator.
        </CardContent>
        <CardFooter className="flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Link
            href={dashboardHref}
            className={cn(buttonVariants(), "w-full sm:w-auto")}
          >
            <LayoutDashboard />
            Go to your dashboard
          </Link>
          <Link
            href="/"
            className={cn(buttonVariants({ variant: "outline" }), "w-full sm:w-auto")}
          >
            <ArrowLeft />
            Back to home
          </Link>
        </CardFooter>
      </Card>
    </main>
  );
}
