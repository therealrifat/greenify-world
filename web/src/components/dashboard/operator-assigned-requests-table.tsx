import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
import type { OperatorPickupRequest } from "@/type/customer";

type OperatorAssignedRequestsTableProps = {
  requests: OperatorPickupRequest[];
};

function getWasteCategories(items: OperatorPickupRequest["items"] = []) {
  if (!items.length) return "—";
  return Array.from(new Set(items.map((item) => item.name))).join(", ");
}

function getEstimatedWeight(items: OperatorPickupRequest["items"] = []) {
  return items.reduce((sum, item) => sum + (item.quantityKg ?? 0), 0);
}

export function OperatorAssignedRequestsTable({
  requests,
}: OperatorAssignedRequestsTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Request #</TableHead>
          <TableHead>Customer name</TableHead>
          <TableHead>Pickup address</TableHead>
          <TableHead>Pickup date</TableHead>
          <TableHead>Waste categories</TableHead>
          <TableHead className="text-right">Est. weight</TableHead>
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
              No assigned requests found.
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
                  <p>{request.address || "—"}</p>
                  <p className="text-xs text-muted-foreground">
                    {request.areaName || "—"}
                  </p>
                </div>
              </TableCell>
              <TableCell>{formatPickupDate(request.pickupDate)}</TableCell>
              <TableCell>{getWasteCategories(request.items)}</TableCell>
              <TableCell className="text-right">
                {getEstimatedWeight(request.items)} kg
              </TableCell>
              <TableCell className="text-right">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`View details for ${formatRequestId(request._id)}`}
                  render={
                    <Link href={`/operator/dashboard/requests/${request._id}`} />
                  }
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
