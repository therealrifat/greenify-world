import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPickupDate, formatRequestId } from "@/lib/pickup-request-format";
import type { PickupRequestRecord } from "@/type/customer";

import { DetailItem } from "@/components/dashboard/request-detail-item";

type PickupDetailsCardProps = {
  request: PickupRequestRecord & { customerName?: string };
  showCustomerName?: boolean;
};

export function PickupDetailsCard({
  request,
  showCustomerName = false,
}: PickupDetailsCardProps) {
  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Pickup details</CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <dl className="grid gap-6 sm:grid-cols-2">
          <DetailItem
            label="Request number"
            value={request.requestNumber ?? formatRequestId(request._id)}
          />
          <DetailItem
            label="Requested on"
            value={formatPickupDate(request.requestDate ?? request.createdAt)}
          />
          {showCustomerName ? (
            <DetailItem label="Customer name" value={request.customerName ?? "—"} />
          ) : null}
          <DetailItem
            label="Pickup address"
            value={`${request.address}, ${request.areaName}`}
          />
          <DetailItem
            label="Scheduled pickup date"
            value={`${formatPickupDate(request.pickupDate)} (${request.timeSlot})`}
          />
          <DetailItem
            label="Assigned operator information"
            value={
              request.assignedOperator ? (
                <div className="space-y-0.5">
                  <p>{request.assignedOperator.name}</p>
                  <p className="text-muted-foreground">
                    {request.assignedOperator.phone}
                  </p>
                </div>
              ) : (
                "Not assigned"
              )
            }
          />
          <div className="sm:col-span-2">
            <DetailItem
              label="Pickup instructions"
              value={request.instructions || "No pickup instructions"}
            />
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}
