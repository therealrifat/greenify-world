import { ManageRequestsTable } from "@/components/dashboard/manage-requests-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DEMO_PICKUP_REQUESTS } from "@/lib/pickup-requests";

export default function ManageRequest() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">Manage requests</h1>
        <p className="text-muted-foreground">
          Review pickup requests, collections, and payment status.
        </p>
      </div>

      <Card>
        <CardHeader className="gap-2 border-b">
          <CardTitle>All requests</CardTitle>
          <p className="text-sm text-muted-foreground">
            {DEMO_PICKUP_REQUESTS.length} requests
          </p>
        </CardHeader>
        <CardContent className="p-0">
          <ManageRequestsTable requests={DEMO_PICKUP_REQUESTS} />
        </CardContent>
      </Card>
    </div>
  );
}
