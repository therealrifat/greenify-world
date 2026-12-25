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
import { paymentRequest } from "@/lib/actions/customer";

type CustomerRequestPaymentDialogProps = {
  request: PickupRequestRecord;
};

export function CustomerRequestPaymentDialog({
  request,
}: CustomerRequestPaymentDialogProps) {
  const [open, setOpen] = useState(false);

  const  handlePayNow = async() => {
    const payload = {
      requestId: request._id,
      request: "PAID",
      payment: "PAID",
      
    };

    console.log("Pay now:", payload);
    const res = await paymentRequest(payload)
    console.log(res)
    setOpen(false);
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
          <Button type="button" onClick={handlePayNow}>
            Pay now
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
