import Link from "next/link";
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
import { formatPickupDate, formatRequestId } from "@/lib/pickup-request-format";
import { formatCurrency } from "@/lib/request-pickup";
import type { AdminPickupRequest } from "@/type/customer";

type ManageRequestsTableProps = {
  requests: AdminPickupRequest[];
};

function getWasteTypes(items: AdminPickupRequest["items"] = []) {
  if (!items.length) return "—";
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
        {requests.length === 0 ? (
          <TableRow>
            <TableCell
              colSpan={7}
              className="py-10 text-center text-sm text-muted-foreground"
            >
              No pickup requests found.
            </TableCell>
          </TableRow>
        ) : (
          requests.map((request) => (
            <TableRow key={request._id}>
              <TableCell className="font-medium">
                {formatRequestId(request._id)}
              </TableCell>
              <TableCell>{request.customerName || "—"}</TableCell>
              <TableCell>
                <div className="space-y-0.5">
                  <p>{formatPickupDate(request.pickupDate)}</p>
                  <p className="text-xs text-muted-foreground">
                    {request.timeSlot || "—"}
                  </p>
                </div>
              </TableCell>
              <TableCell>{getWasteTypes(request.items)}</TableCell>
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
                  render={<Link href={`/admin/dashboard/request/${request._id}`} />}
                >
                  <ArrowRight />
                </Button>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
