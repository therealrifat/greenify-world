import { AppSidebar } from "@/components/dashboard/app-sidebar";
import { NotificationBell } from "@/components/dashboard/notification-bell";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { userNotifications } from "@/lib/api/public";
import type { DashboardNotification } from "@/lib/demo/notifications-data";
import { getLoggedInUserId, requireSession } from "@/lib/user";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  await requireSession();
  const userId = await getLoggedInUserId();

  let notifications: DashboardNotification[] = [];
  if (userId) {
    try {
      const result = await userNotifications(userId);
      notifications = Array.isArray(result)
        ? result
        : Array.isArray(result?.data)
          ? result.data
          : [];
    } catch {
      notifications = [];
    }
  }

  return (
    <TooltipProvider>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <span className="text-sm font-medium text-muted-foreground">Dashboard</span>
            <div className="ml-auto">
              <NotificationBell initialNotifications={notifications} />
            </div>
          </header>
          <div className="flex flex-1 flex-col p-4">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
