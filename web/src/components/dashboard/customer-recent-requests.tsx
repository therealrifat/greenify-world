import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { StatusBadge } from "@/components/dashboard/request-status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import type { DashboardRequest } from "@/app/(dashboard)/(customer)/dashboard/demo-data";

type CustomerRecentRequestsProps = {
  requests: DashboardRequest[];
};

function formatCreatedDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function CustomerRecentRequests({
  requests,
}: CustomerRecentRequestsProps) {
  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-start justify-between gap-4 border-b">
        <div className="space-y-1">
          <CardTitle>Recent collection requests</CardTitle>
          <p className="text-sm text-muted-foreground">
            Your latest pickup requests and their status.
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          render={<Link href="/dashboard/requests" />}
        >
          View all
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Request #</TableHead>
              <TableHead>Requested</TableHead>
              <TableHead>Pickup</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requests.map((request) => (
              <TableRow key={request._id}>
                <TableCell className="font-medium">
                  {formatRequestId(request._id)}
                </TableCell>
                <TableCell>{formatCreatedDate(request.createdAt)}</TableCell>
                <TableCell>{formatPickupDate(request.pickupDate)}</TableCell>
                <TableCell>
                  <StatusBadge status={request.request} kind="request" />
                </TableCell>
                <TableCell className="text-right">
                  {formatCurrency(
                    request.finalCollectionFee ?? request.estimatedCollectionFee,
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`View details for ${formatRequestId(request._id)}`}
                    render={<Link href={`/dashboard/requests/${request._id}`} />}
                  >
                    <ArrowRight />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
