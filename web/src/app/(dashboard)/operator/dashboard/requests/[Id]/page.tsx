import { PickupRequestDetailsView } from "@/components/dashboard/pickup-request-details-view";
import { PickupRequestStatusCard } from "@/components/dashboard/pickup-request-status-card";
import { getOpPickupRequestDetails } from "@/lib/api/operator";
import { DEMO_OPERATOR_ASSIGNED_REQUESTS } from "@/lib/operator-requests";
import type { OperatorPickupRequest } from "@/type/customer";

const OperatorRequestDetailsPage = async ({
  params,
}: {
  params: Promise<{ Id: string }>;
}) => {
  const { Id } = await params;

  // Replace this demo lookup with an API call later.
  const request = await getOpPickupRequestDetails(Id)
  console.log(request)
  const requests = DEMO_OPERATOR_ASSIGNED_REQUESTS.find((item) => item._id === Id) as
    | OperatorPickupRequest
    | undefined;

  return (
    <PickupRequestDetailsView
      request={request}
      backHref="/operator/dashboard/requests"
      notFoundMessage="The assigned pickup request you are looking for does not exist."
      showCustomerName
      actions={request ? <PickupRequestStatusCard request={request} /> : null}
    />
  );
};

export default OperatorRequestDetailsPage;
