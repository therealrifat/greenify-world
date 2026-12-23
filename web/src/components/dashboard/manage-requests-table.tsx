import { ArrowRight } from "lucide-react";

import { StatusBadge } from "@/components/dashboard/request-status-badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency } from "@/lib/request-pickup";
import type { AdminPickupRequest } from "@/type/customer";
import Link from "next/link";
import { formatId } from "@/app/(dashboard)/(customer)/dashboard/requests/page";

type ManageRequestsTableProps = {
  requests: AdminPickupRequest[];
};

function formatDate(value: string) {
  const date = value.includes("T")
    ? new Date(value)
    : new Date(`${value}T00:00:00`);

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getWasteTypes(items: AdminPickupRequest["items"]) {
  return Array.from(new Set(items.map((item) => item.name))).join(", ");
}

export function ManageRequestsTable({ requests }: ManageRequestsTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Request</TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Pickup</TableHead>
          <TableHead>Waste type</TableHead>
          <TableHead className="text-right">Amount</TableHead>
          <TableHead className="text-center">Request status</TableHead>
          <TableHead className="text-right">Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {requests.map((request) => (
          <TableRow key={request._id}>
            <TableCell className="font-medium">
              {formatId(request._id)}
            </TableCell>
            <TableCell>{request.customerName}</TableCell>
            <TableCell>
              <div className="space-y-0.5">
                <p>{formatDate(request.pickupDate)}</p>
                <p className="text-xs text-muted-foreground">
                  {request.timeSlot}
                </p>
              </div>
            </TableCell>
            <TableCell>{getWasteTypes(request.items)}</TableCell>
            <TableCell className="text-right">
              {formatCurrency(request.estimatedCollectionFee)}
            </TableCell>
            <TableCell className="text-center">
              <StatusBadge status={request.request} kind="request" />
            </TableCell>
            <TableCell className="text-right">
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={`View details for ${request._id}`}
                render={<Link href={`/admin/dashboard/request/${request._id}`} />}
              >
              <ArrowRight />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
