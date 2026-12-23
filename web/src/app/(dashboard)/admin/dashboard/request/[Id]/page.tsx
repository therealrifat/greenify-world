import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { PickupDetailsCard } from "@/components/dashboard/pickup-details-card";
import { PickupRequestActionsCard } from "@/components/dashboard/pickup-request-actions-card";
import { PickupRequestNotFound } from "@/components/dashboard/pickup-request-not-found";
import { RequestTimeline } from "@/components/dashboard/request-timeline";
import { WasteBreakdownCard } from "@/components/dashboard/waste-breakdown-card";
import { Button } from "@/components/ui/button";
import { getActiveOperator, getPickupRequestDetails } from "@/lib/api/admin";
import type { AdminPickupRequest } from "@/type/customer";
import type { ActiveOperatorOption } from "@/type/operator";

const AdminRequestPage = async ({
  params,
}: {
  params: Promise<{ Id: string }>;
}) => {
  const { Id } = await params;

  let request: AdminPickupRequest | null | undefined;
  let operators: ActiveOperatorOption[] = [];

  try {
    const [result, activeOperators] = await Promise.all([
      getPickupRequestDetails(Id),
      getActiveOperator(),
    ]);

    request = (Array.isArray(result) ? result[0] : result) as
      | AdminPickupRequest
      | null
      | undefined;
    operators = Array.isArray(activeOperators) ? activeOperators : [];
  } catch {
    request = null;
    operators = [];
  }

  if (!request?._id) {
    return (
      <PickupRequestNotFound
        backHref="/admin/dashboard/request"
        message="The pickup request you are looking for does not exist."
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <Button
          variant="ghost"
          className="w-fit px-0"
          render={<Link href="/admin/dashboard/request" />}
        >
          <ArrowLeft />
          Back to requests
        </Button>

        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">
            {request.requestNumber}
          </p>
          <h1 className="text-2xl font-semibold">Request details</h1>
          <p className="text-muted-foreground">
            Review the pickup and collection information for this request.
          </p>
          <p className="text-sm text-muted-foreground">
            Customer:{" "}
            <span className="font-medium text-foreground">
              {request.customerName}
            </span>
          </p>
        </div>

        <RequestTimeline currentStatus={request.request} />
      </div>

      <PickupDetailsCard request={request} showCustomerName />
      <WasteBreakdownCard request={request} />
      <div className="flex justify-end">
        <div className="w-full lg:max-w-xl">
          <PickupRequestActionsCard request={request} operators={operators} />
        </div>
      </div>
    </div>
  );
};

export default AdminRequestPage;
