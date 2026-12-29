import { OperatorAssignedRequestsTable } from "@/components/dashboard/operator-assigned-requests-table";
import { PickupRequestFilters } from "@/components/dashboard/pickup-request-filters";
import { UrlPagination } from "@/components/dashboard/url-pagination";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getOpPickupRequest } from "@/lib/api/operator";
import { PICKUP_REQUEST_STATUS_OPTIONS } from "@/lib/pickup-request-format";
import { getSearchParamValue, type SearchParamRecord } from "@/lib/search-params";
import { getLoggedInUserId } from "@/lib/user";
import { toArray } from "@/lib/utils";
import type { OperatorPickupRequest } from "@/type/customer";

type MyAssignedRequestsPageProps = {
  searchParams?: Promise<SearchParamRecord>;
};

const REQUESTS_PAGE_SIZE = 10;

const MyAssignedRequests = async ({
  searchParams,
}: MyAssignedRequestsPageProps) => {
  const resolvedSearchParams = (await searchParams) ?? {};
  const search = getSearchParamValue(resolvedSearchParams.search)?.trim() ?? "";
  const requestParam = getSearchParamValue(resolvedSearchParams.request) ?? "all";
  const requestStatus = PICKUP_REQUEST_STATUS_OPTIONS.some(
    (option) => option.value === requestParam,
  )
    ? requestParam
    : "all";
  const pageParam = Number(getSearchParamValue(resolvedSearchParams.page) ?? "1");
  const page =
    Number.isFinite(pageParam) && pageParam > 0 ? Math.floor(pageParam) : 1;

  // URL query params (`search`, `request`, `page`) mirror the admin filtering system.
  const operatorRequestQuery = new URLSearchParams({
    ...(requestStatus !== "all" ? { request: requestStatus } : {}),
    ...(search ? { search } : {}),
    ...(page > 1 ? { page: String(page) } : {}),
  }).toString();
  console.log(operatorRequestQuery);

  const userId = await getLoggedInUserId();

  let requests: OperatorPickupRequest[] = [];
  let totalRequests = 0;
  let totalPages = 1;
  if (userId) {
    try {
      const result = await getOpPickupRequest(userId, operatorRequestQuery);
      requests = toArray<OperatorPickupRequest>(result);

      const meta =
        result && typeof result === "object" && !Array.isArray(result)
          ? (result as { total?: unknown; totalPages?: unknown })
          : null;
      const responseTotal = Number(meta?.total);
      totalRequests =
        Number.isFinite(responseTotal) && responseTotal >= 0
          ? responseTotal
          : requests.length;
      const responseTotalPages = Number(meta?.totalPages);
      totalPages =
        Number.isFinite(responseTotalPages) && responseTotalPages >= 1
          ? Math.floor(responseTotalPages)
          : Math.max(1, Math.ceil(totalRequests / REQUESTS_PAGE_SIZE));
    } catch {
      requests = [];
      totalRequests = 0;
      totalPages = 1;
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">My Assigned Requests</h1>
        <p className="text-muted-foreground">
          View pickup requests assigned to you.
        </p>
      </div>

      <Card>
        <CardHeader className="gap-4 border-b">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-1">
              <CardTitle>Assigned requests</CardTitle>
              <p className="text-sm text-muted-foreground">
                {totalRequests} requests
              </p>
            </div>

            <PickupRequestFilters
              key={`${requestStatus}|${search}`}
              query={search}
              status={requestStatus}
              searchParamKey="search"
              statusParamKey="request"
              statusOptions={PICKUP_REQUEST_STATUS_OPTIONS}
            />
          </div>
        </CardHeader>
        <CardContent className="space-y-4 p-0 pb-4">
          <OperatorAssignedRequestsTable requests={requests} />
          <UrlPagination page={page} totalPages={totalPages} />
        </CardContent>
      </Card>
    </div>
  );
};

export default MyAssignedRequests;
