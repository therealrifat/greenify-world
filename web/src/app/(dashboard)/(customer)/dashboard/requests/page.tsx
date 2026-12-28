
import { ArrowRight, Plus } from "lucide-react";

import { StatusBadge } from "@/components/dashboard/request-status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { formatCurrency } from "@/lib/request-pickup";
import { getMyRequestPickup } from "@/lib/api/customer";
import { MyPickupRequest } from "@/type/customer";
import { getLoggedInUserId } from "@/lib/user";
import Link from "next/link";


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

const SORT_OPTIONS = [
  { value: "newest", label: "Request date: Newest first" },
  { value: "oldest", label: "Request date: Oldest first" },
] as const;
function formatDate(value?: string | null) {
  if (!value) return "—";
  const date = new Date(value.includes("T") ? value : `${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export const formatDates = (date?: string | null) => {
  if (!date) return "—";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "—";
  return parsed.toISOString().split("T")[0];
};

export const formatId = (id?: string | null) => {
  if (!id) return "—";
  return id.slice(-6).toUpperCase();
};

const Requests = async () => {
  const userId = await getLoggedInUserId();

  let myRequestPickup: MyPickupRequest[] = [];
  if (userId) {
    try {
      const result = await getMyRequestPickup(userId);
      myRequestPickup = Array.isArray(result)
        ? result
        : Array.isArray(result?.data)
          ? result.data
          : [];
    } catch {
      myRequestPickup = [];
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold">My requests</h1>
          <p className="text-muted-foreground">
            Track your pickup requests and collection details.
          </p>
        </div>
        <Button render={<Link href="/dashboard/request-pickup" />}>
          <Plus />
          Request pickup
        </Button>
      </div>

      <Card>
        <CardHeader className="gap-4 border-b">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-1">
              <CardTitle>All collections</CardTitle>
              <p className="text-sm text-muted-foreground">
                {myRequestPickup.length} requests
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              <div className="space-y-1">
                <label
                  htmlFor="request-search"
                  className="text-xs font-medium text-muted-foreground"
                >
                  Search
                </label>
                <Input
                  id="request-search"
                  placeholder="Search request number..."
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

              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">
                  Sort by
                </label>
                <Select defaultValue="newest">
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Sort by request date" />
                  </SelectTrigger>
                  <SelectContent>
                    {SORT_OPTIONS.map((option) => (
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
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Request #</TableHead>
                <TableHead>Requested on</TableHead>
                <TableHead>Pickup</TableHead>
                <TableHead>Waste type</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-center">Request status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {myRequestPickup.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="py-10 text-center text-sm text-muted-foreground"
                  >
                    No pickup requests found.
                  </TableCell>
                </TableRow>
              ) : (
                myRequestPickup.map((request: MyPickupRequest) => (
                  <TableRow key={request._id}>
                    <TableCell className="font-medium">
                      {formatId(request._id)}
                    </TableCell>
                    <TableCell>{formatDates(request.createdAt)}</TableCell>
                    <TableCell>
                      <div className="space-y-0.5">
                        <p>{formatDate(request.pickupDate)}</p>
                        <p className="text-xs text-muted-foreground">
                          {request.timeSlot || "—"}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      {request.items?.length
                        ? request.items.map((item) => item.name).join(", ")
                        : "—"}
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(request.estimatedCollectionFee ?? 0)}
                    </TableCell>
                    <TableCell className="text-center">
                      <StatusBadge status={request.request} kind="request" />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`View details for ${request._id}`}
                        render={<Link href={`/dashboard/requests/${request._id}`} />}
                      >
                        <ArrowRight />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Requests;
