"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { formatCurrency } from "@/lib/request-pickup";
import type { PickupRequestRecord } from "@/type/customer";

import { payNowRequest } from "@/lib/actions/payment";

type CustomerRequestPaymentDialogProps = {
  request: PickupRequestRecord;
};

function getPaymentUrl(response: unknown) {
  if (typeof response === "string") return response;
  if (!response || typeof response !== "object") return null;

  const data = response as Record<string, unknown>;
  const nested = (data.data as Record<string, unknown> | undefined) ?? undefined;

  const url =
    data.url ??
    data.paymentUrl ??
    data.GatewayPageURL ??
    data.gatewayUrl ??
    nested?.url ??
    nested?.paymentUrl ??
    nested?.GatewayPageURL ??
    nested?.gatewayUrl;

  return typeof url === "string" && url ? url : null;
}

export function CustomerRequestPaymentDialog({
  request,
}: CustomerRequestPaymentDialogProps) {
  const [open, setOpen] = useState(false);
  const [isPaying, setIsPaying] = useState(false);

  const handlePayNow = async () => {
    const payload = {
      requestId: request._id,
    };

    // console.log("Pay now:", payload);

    try {
      setIsPaying(true);
      const res = await payNowRequest(payload);
      console.log(res);

      const payLink = getPaymentUrl(res);
      if (!payLink) {
        console.error("Payment link not found in response:", res);
        return;
      }

      window.location.assign(payLink);
    } catch (error) {
      console.error("Failed to start payment:", error);
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button type="button" className="w-full" />}>
        Pay Now
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Pay pickup request</DialogTitle>
          <DialogDescription>
            Review the collection fee before confirming payment.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-4 text-sm">
            <span className="text-muted-foreground">Estimated collection fee</span>
            <span className="font-medium">
              {formatCurrency(request.estimatedCollectionFee)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4 text-sm">
            <span className="text-muted-foreground">Final collection fee</span>
            <span className="font-medium">
              {request.finalCollectionFee === null
                ? "Not finalized"
                : formatCurrency(request.finalCollectionFee)}
            </span>
          </div>
        </div>

        <DialogFooter>
          <DialogClose render={<Button type="button" variant="outline" />}>
            Cancel
          </DialogClose>
          <Button type="button" onClick={handlePayNow} disabled={isPaying}>
            {isPaying ? "Redirecting..." : "Pay now"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
