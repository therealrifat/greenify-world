import { PickupRequestActionsCard } from "@/components/dashboard/pickup-request-actions-card";
import { PickupRequestDetailsView } from "@/components/dashboard/pickup-request-details-view";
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

  return (
    <PickupRequestDetailsView
      request={request}
      backHref="/admin/dashboard/request"
      notFoundMessage="The pickup request you are looking for does not exist."
      showCustomerName
      actions={
        request?._id ? (
          <PickupRequestActionsCard request={request} operators={operators} />
        ) : null
      }
    />
  );
};

export default AdminRequestPage;
