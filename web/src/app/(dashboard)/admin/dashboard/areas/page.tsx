import { AddAreaDialog } from "@/components/dashboard/add-area-dialog";
import { AreasTable } from "@/components/dashboard/areas-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getServiceArea } from "@/lib/api/admin";
import { DEMO_ACTIVE_AREAS } from "@/lib/areas";

export default async function AreasPage() {
  // const areas = DEMO_ACTIVE_AREAS;
  const areas = await getServiceArea()

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold">View all service areas</h1>
          <p className="text-muted-foreground">
            Review service areas, coverage locations, and status.
          </p>
        </div>
        <AddAreaDialog />
      </div>

      <Card>
        <CardHeader className="gap-2 border-b">
          <CardTitle>Service area details</CardTitle>
          <p className="text-sm text-muted-foreground">
            {areas.length} service areas
          </p>
        </CardHeader>
        <CardContent className="p-0">
          <AreasTable areas={areas} />
        </CardContent>
      </Card>
    </div>
  );
}
