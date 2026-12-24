import { PickupRequestDetailsView } from "@/components/dashboard/pickup-request-details-view";
import { PickupRequestStatusCard } from "@/components/dashboard/pickup-request-status-card";
import { getOpPickupRequestDetails } from "@/lib/api/operator";
import type { OperatorPickupRequest } from "@/type/customer";

const OperatorRequestDetailsPage = async ({
  params,
}: {
  params: Promise<{ Id: string }>;
}) => {
  const { Id } = await params;

  let request: OperatorPickupRequest | null | undefined;

  try {
    const result = await getOpPickupRequestDetails(Id);
    console.log(result)
    request = (Array.isArray(result) ? result[0] : result) as
      | OperatorPickupRequest
      | null
      | undefined;
  } catch {
    request = null;
  }

  return (
    <PickupRequestDetailsView
      request={request}
      backHref="/operator/dashboard/requests"
      notFoundMessage="The assigned pickup request you are looking for does not exist."
      showCustomerName
      enableCollectionRecording
      actions={request ? <PickupRequestStatusCard request={request} /> : null}
    />
  );
};

export default OperatorRequestDetailsPage;
