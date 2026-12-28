import { DataTableSkeleton } from "@/components/dashboard/data-table-skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function OperatorRequestsLoading() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>

      <Card>
        <CardHeader className="gap-2 border-b">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-4 w-20" />
        </CardHeader>
        <CardContent className="p-0">
          <DataTableSkeleton
            columns={[
              { header: "Request #", cell: <Skeleton className="h-4 w-16" /> },
              { header: "Customer name", cell: <Skeleton className="h-4 w-28" /> },
              {
                header: "Pickup address",
                cell: (
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-40 max-w-full" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                ),
              },
              { header: "Pickup date", cell: <Skeleton className="h-4 w-28" /> },
              { header: "Waste categories", cell: <Skeleton className="h-4 w-32 max-w-full" /> },
              {
                header: "Est. weight",
                headClassName: "text-right",
                cellClassName: "text-right",
                cell: <Skeleton className="ml-auto h-4 w-14" />,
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
