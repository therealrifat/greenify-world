import { ManageRequestsTable } from "@/components/dashboard/manage-requests-table";
import { PickupRequestFilters } from "@/components/dashboard/pickup-request-filters";
import { UrlPagination } from "@/components/dashboard/url-pagination";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAllPickupRequest } from "@/lib/api/admin";
import { PICKUP_REQUEST_STATUS_OPTIONS } from "@/lib/pickup-request-format";
import { getSearchParamValue, type SearchParamRecord } from "@/lib/search-params";
import { toArray } from "@/lib/utils";
import type { AdminPickupRequest } from "@/type/customer";

type ManageRequestPageProps = {
  searchParams?: Promise<SearchParamRecord>;
};

const REQUESTS_PAGE_SIZE = 10;

export default async function ManageRequest({
  searchParams,
}: ManageRequestPageProps) {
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

  let pickupRequest: AdminPickupRequest[] = [];
  let totalRequests = 0;
  let totalPages = 1;
  try {
    const pickupRequestQuery = new URLSearchParams({
      ...(requestStatus !== "all" ? { request: requestStatus } : {}),
      ...(search ? { search } : {}),
      ...(page > 1 ? { page: String(page) } : {}),
    }).toString();
    console.log(pickupRequestQuery);

    const result = await getAllPickupRequest(pickupRequestQuery);
    pickupRequest = toArray<AdminPickupRequest>(result);

    const meta =
      result && typeof result === "object" && !Array.isArray(result)
        ? (result as { total?: unknown; totalPages?: unknown })
        : null;
    const responseTotal = Number(meta?.total);
    totalRequests =
      Number.isFinite(responseTotal) && responseTotal >= 0
        ? responseTotal
        : pickupRequest.length;
    const responseTotalPages = Number(meta?.totalPages);
    totalPages =
      Number.isFinite(responseTotalPages) && responseTotalPages >= 1
        ? Math.floor(responseTotalPages)
        : Math.max(1, Math.ceil(totalRequests / REQUESTS_PAGE_SIZE));
  } catch {
    pickupRequest = [];
    totalRequests = 0;
    totalPages = 1;
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">Manage requests</h1>
        <p className="text-muted-foreground">
          Review pickup requests, collections, and payment status.
        </p>
      </div>

      <Card>
        <CardHeader className="gap-4 border-b">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-1">
              <CardTitle>All requests</CardTitle>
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
          <ManageRequestsTable requests={pickupRequest} />
          <UrlPagination page={page} totalPages={totalPages} />
        </CardContent>
      </Card>
    </div>
  );
}
