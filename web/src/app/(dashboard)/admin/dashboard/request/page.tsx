import { ManageRequestsTable } from "@/components/dashboard/manage-requests-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getAllPickupRequest } from "@/lib/api/admin";
import { toArray } from "@/lib/utils";
import type { AdminPickupRequest } from "@/type/customer";

const REQUEST_STATUS_OPTIONS = [
  { value: "all", label: "All statuses" },
  { value: "REQUESTED", label: "Requested" },
  { value: "APPROVED", label: "Approved" },
  { value: "SCHEDULED", label: "Scheduled" },
  { value: "COLLECTED", label: "Collected" },
  { value: "AWAITING_PAYMENT", label: "Awaiting payment" },
  { value: "PAID", label: "Paid" },
  { value: "COMPLETED", label: "Completed" },
] as const;

export default async function ManageRequest() {
  let pickupRequest: AdminPickupRequest[] = [];
  try {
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

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <label
                  htmlFor="request-search"
                  className="text-xs font-medium text-muted-foreground"
                >
                  Search
                </label>
                <Input
                  id="request-search"
                  placeholder="Search request number or name..."
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">
                  Request status
                </label>
                <Select defaultValue="all">
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="All statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    {REQUEST_STATUS_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <ManageRequestsTable requests={pickupRequest} />
        </CardContent>
      </Card>
    </div>
  );
}
