import { OperatorAssignedRequestsTable } from "@/components/dashboard/operator-assigned-requests-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getOpPickupRequest } from "@/lib/api/operator";
import { getLoggedInUserId } from "@/lib/user";

const MyAssignedRequests = async () => {
  const userId = await getLoggedInUserId();
  const requests = await getOpPickupRequest(userId);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">My Assigned Requests</h1>
        <p className="text-muted-foreground">
          View pickup requests assigned to you.
        </p>
      </div>

      <Card>
        <CardHeader className="gap-2 border-b">
          <CardTitle>Assigned requests</CardTitle>
          <p className="text-sm text-muted-foreground">{requests.length} requests</p>
        </CardHeader>
        <CardContent className="p-0">
          <OperatorAssignedRequestsTable requests={requests} />
        </CardContent>
      </Card>
    </div>
  );
};

export default MyAssignedRequests;