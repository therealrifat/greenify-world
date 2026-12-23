import { StatusBadge } from "@/components/dashboard/request-status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/request-pickup";
import type { PickupRequestRecord } from "@/type/customer";

import { DetailItem } from "@/components/dashboard/request-detail-item";

type PickupRequestStatusCardProps = {
  request: PickupRequestRecord;
};

export function PickupRequestStatusCard({
  request,
}: PickupRequestStatusCardProps) {
  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Status & payment</CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <dl className="grid gap-6 sm:grid-cols-2">
          <DetailItem
            label="Collection status"
            value={<StatusBadge status={request.request} kind="request" />}
          />
          <DetailItem
            label="Payment status"
            value={<StatusBadge status={request.payment} kind="payment" />}
          />
          <DetailItem
            label="Estimated collection fee"
            value={formatCurrency(request.estimatedCollectionFee)}
          />
          <DetailItem
            label="Final collection fee"
            value={
              request.finalCollectionFee === null
                ? "Not finalized"
                : formatCurrency(request.finalCollectionFee)
            }
          />
          <div className="sm:col-span-2">
            <DetailItem
              label="Collection notes"
              value={request.collectionNotes || "No collection notes"}
            />
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}
