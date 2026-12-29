import { ManageRequestsTable } from "@/components/dashboard/manage-requests-table";
import { PickupRequestFilters } from "@/components/dashboard/pickup-request-filters";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAllPickupRequest } from "@/lib/api/admin";
import { PICKUP_REQUEST_STATUS_OPTIONS } from "@/lib/pickup-request-format";
import { getSearchParamValue, type SearchParamRecord } from "@/lib/search-params";
import { toArray } from "@/lib/utils";
import type { AdminPickupRequest } from "@/type/customer";

type ManageRequestPageProps = {
  searchParams?: Promise<SearchParamRecord>;
};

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

  let pickupRequest: AdminPickupRequest[] = [];
  try {
    // URL query params (`search`, `request`) are set for backend handling later.
    // const result = await getAllPickupRequest({ search, request: requestStatus });
    const pickupRequestQuery = new URLSearchParams({
      ...(requestStatus !== "all" ? { request: requestStatus } : {}),
      ...(search ? { search } : {}),
    }).toString();
    console.log(pickupRequestQuery);

    const result = await getAllPickupRequest();
    pickupRequest = toArray<AdminPickupRequest>(result);
  } catch {
    pickupRequest = [];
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
                {pickupRequest.length} requests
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
        <CardContent className="p-0">
          <ManageRequestsTable requests={pickupRequest} />
        </CardContent>
      </Card>
    </div>
  );
}
