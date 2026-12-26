"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye } from "lucide-react";

import { StatusBadge } from "@/components/dashboard/request-status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatRequestId } from "@/lib/pickup-request-format";
import { formatCurrency } from "@/lib/request-pickup";
import type { CustomerPaymentRecord } from "@/app/(dashboard)/(customer)/dashboard/payments/demo-data";

type CustomerPaymentsTableProps = {
  payments: CustomerPaymentRecord[];
};

function formatPaymentDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b py-3 last:border-b-0">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-sm font-medium text-right">{value}</p>
    </div>
  );
}

export function CustomerPaymentsTable({ payments }: CustomerPaymentsTableProps) {
  const [selectedPayment, setSelectedPayment] =
    useState<CustomerPaymentRecord | null>(null);

  return (
    <>
      <Card>
        <CardHeader className="border-b">
          <CardTitle>Payment records</CardTitle>
          <p className="text-sm text-muted-foreground">
            View your own payment transactions for pickup requests.
          </p>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Request #</TableHead>
                <TableHead>Transaction ID</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((payment) => (
                <TableRow key={payment._id}>
                  <TableCell className="font-medium">
                    {formatRequestId(payment.requestId)}
                  </TableCell>
                  <TableCell className="font-mono text-xs">
                    {payment.transactionId}
                  </TableCell>
                  <TableCell className="text-right">
                    {`৳ ${Number(formatCurrency(payment.paymentAmount)).toLocaleString()}`}
                  </TableCell>
                  <TableCell>{payment.paymentMethod}</TableCell>
                  <TableCell>{formatPaymentDate(payment.paymentDate)}</TableCell>
                  <TableCell>
                    <StatusBadge status={payment.paymentStatus} kind="payment" />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedPayment(payment)}
                    >
                      <Eye />
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog
        open={selectedPayment !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedPayment(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Payment details</DialogTitle>
            <DialogDescription>
              Transaction details for this pickup request.
            </DialogDescription>
          </DialogHeader>

          {selectedPayment ? (
            <div className="rounded-xl border px-4">
              <DetailRow
                label="Request number"
                value={formatRequestId(selectedPayment.requestId)}
              />
              <DetailRow label="Transaction ID" value={selectedPayment.transactionId} />
              <DetailRow
                label="Payment amount"
                value={`৳ ${Number(formatCurrency(selectedPayment.paymentAmount)).toLocaleString()}`}
              />
              <DetailRow label="Payment method" value={selectedPayment.paymentMethod} />
              <DetailRow
                label="Payment date"
                value={formatPaymentDate(selectedPayment.paymentDate)}
              />
              <DetailRow label="Payment status" value={selectedPayment.paymentStatus} />
              <div className="flex items-center justify-between gap-4 py-3">
                <p className="text-sm text-muted-foreground">Request</p>
                <Button
                  variant="outline"
                  size="sm"
                  render={
                    <Link href={`/dashboard/requests/${selectedPayment.requestId}`} />
                  }
                >
                  Open request
                </Button>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
