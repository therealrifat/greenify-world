import { DataTableSkeleton } from "@/components/dashboard/data-table-skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function ManageRequestsLoading() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-8 w-44" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>

      <Card>
        <CardHeader className="gap-4 border-b">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2">
              <Skeleton className="h-5 w-28" />
              <Skeleton className="h-4 w-20" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Skeleton className="h-9 w-full min-w-44" />
              <Skeleton className="h-9 w-full min-w-44" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <DataTableSkeleton
            columns={[
              { header: "Request", cell: <Skeleton className="h-4 w-16" /> },
              { header: "Name", cell: <Skeleton className="h-4 w-28" /> },
              {
                header: "Pickup",
                cell: (
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                ),
              },
              { header: "Waste type", cell: <Skeleton className="h-4 w-36 max-w-full" /> },
              {
                header: "Amount",
                headClassName: "text-right",
                cellClassName: "text-right",
                cell: <Skeleton className="ml-auto h-4 w-16" />,
              },
              {
                header: "Request status",
                headClassName: "text-center",
                cellClassName: "text-center",
                cell: <Skeleton className="mx-auto h-6 w-24 rounded-full" />,
              },
              {
                header: "Action",
                headClassName: "text-right",
                cellClassName: "text-right",
                cell: <Skeleton className="ml-auto size-8 rounded-md" />,
              },
            ]}
          />
        </CardContent>
      </Card>
    </div>
  );
}
