import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { CollectionRecordingProvider } from "@/components/dashboard/collection-recording-context";
import { PickupDetailsCard } from "@/components/dashboard/pickup-details-card";
import { PickupRequestNotFound } from "@/components/dashboard/pickup-request-not-found";
import { RecycleSummaryCard } from "@/components/dashboard/recycle-summary-card";
import { RequestTimeline } from "@/components/dashboard/request-timeline";
import { WasteBreakdownCard } from "@/components/dashboard/waste-breakdown-card";
import { Button } from "@/components/ui/button";
import { formatRequestId } from "@/lib/pickup-request-format";
import type { RecycleSummaryRecord } from "@/lib/demo/recycle-summary-data";
import type { PickupRequestRecord } from "@/type/customer";

type PickupRequestDetailsViewProps = {
  request: (PickupRequestRecord & { customerName?: string }) | null | undefined;
  backHref: string;
  backLabel?: string;
  notFoundMessage: string;
  showCustomerName?: boolean;
  enableCollectionRecording?: boolean;
  recycleSummary?: RecycleSummaryRecord | null;
  actions?: React.ReactNode;
};

export function PickupRequestDetailsView({
  request,
  backHref,
  backLabel = "Back to requests",
  notFoundMessage,
  showCustomerName = false,
  enableCollectionRecording = false,
  recycleSummary,
  actions,
}: PickupRequestDetailsViewProps) {
  if (!request?._id) {
    return (
      <PickupRequestNotFound backHref={backHref} message={notFoundMessage} />
    );
  }


  const content = (
    <div className="space-y-6">
      <div className="space-y-4">
        <Button
          variant="ghost"
          className="w-fit px-0"
          render={<Link href={backHref} />}
        >
          <ArrowLeft />
          {backLabel}
        </Button>

        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">
            {request.requestNumber ?? formatRequestId(request._id)}
          </p>
          <h1 className="text-2xl font-semibold">Request details</h1>
          <p className="text-muted-foreground">
            Review the pickup and collection information for this request.
          </p>
          {showCustomerName ? (
            <p className="text-sm text-muted-foreground">
              Customer:{" "}
              <span className="font-medium text-foreground">
                {request.customerName ?? "—"}
              </span>
            </p>
          ) : null}
        </div>

        <RequestTimeline currentStatus={request.request} />
      </div>

      <PickupDetailsCard request={request} showCustomerName={showCustomerName} />
      <WasteBreakdownCard request={request} />
      {recycleSummary ? <RecycleSummaryCard summary={recycleSummary} /> : null}

      {actions ? (
        <div className="flex justify-end">
          <div className="w-full lg:max-w-xl">{actions}</div>
        </div>
      ) : null}
    </div>
  );

  return enableCollectionRecording ? (
    <CollectionRecordingProvider enabled>{content}</CollectionRecordingProvider>
  ) : (
    content
  );
}
