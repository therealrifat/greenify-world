"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { StatusBadge } from "@/components/dashboard/request-status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatCurrency } from "@/lib/request-pickup";
import type { PickupRequestRecord } from "@/type/customer";
import type { ActiveOperatorOption } from "@/type/operator";

import { DetailItem } from "@/components/dashboard/request-detail-item";
import { assignOperator, pickupRequestAppRej } from "@/lib/actions/admin";

type PickupRequestActionsCardProps = {
  request: PickupRequestRecord;
  operators: ActiveOperatorOption[];
};

export function PickupRequestActionsCard({
  request,
  operators,
}: PickupRequestActionsCardProps) {
  const [selectedOperatorId, setSelectedOperatorId] = useState(
    request.assignedOperator?.operatorId ?? "",
  );
  const [rejectOpen, setRejectOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const router = useRouter();
  const canManageRequest = request.request === "REQUESTED";
  const operatorOptions = operators.map((operator) => ({
    value: operator._id,
    label: operator.name,
  }));

  async function handleAssignOperator(operatorId: string) {
    const selectedOperator = operators.find(
      (operator) => operator._id === operatorId,
    );

    if (!selectedOperator) return;

    const payload = {
      operatorId,
      name: selectedOperator.name,
      phone: selectedOperator.phone,
      pickupRequestId: request._id,
    };

    try {
      await assignOperator(payload);
      toast.success("Operator assigned successfully");
    } catch (error) {
      console.error("Failed to assign operator:", error);
      toast.error("Failed to assign operator");
    }
  }

  function handleSaveOperator() {
    void handleAssignOperator(selectedOperatorId);
  }

  async function handleRequestStatus(status: "approve" | "reject") {
    const payload = {
      pickupReqId: request._id,
      status,
      ...(status === "reject" ? { reason: rejectReason } : {}),
    };

    console.log(payload);

    try {
      const res = await pickupRequestAppRej(payload);
      console.log(res);

      toast.success(
        status === "approve"
          ? "Pickup request approved successfully"
          : "Pickup request rejected successfully",
      );

      if (status === "reject") {
        setRejectOpen(false);
        setRejectReason("");
      }

      router.refresh();
    } catch (error) {
      console.error("Failed to update pickup request status:", error);
      toast.error("Failed to update pickup request status");
    }
  }

  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 pt-6">
        <dl className="grid gap-6 sm:grid-cols-2">
          <DetailItem
            label="Collection status"
            value={<StatusBadge status={request.request} kind="request" />}
          />
          <DetailItem
            label="Payment status"
            value={<StatusBadge status={request.payment} kind="payment" />}
          />
          <DetailItem
            label="Estimated collection fee"
            value={formatCurrency(request.estimatedCollectionFee)}
          />
          <DetailItem
            label="Final collection fee"
            value={
              request.finalCollectionFee === null
                ? "Not finalized"
                : formatCurrency(request.finalCollectionFee)
            }
          />
          <div className="sm:col-span-2">
            <DetailItem
              label="Assigned operator"
              value={
                request.assignedOperator ? (
                  <div className="space-y-0.5">
                    <p>{request.assignedOperator.name}</p>
                    <p className="text-muted-foreground">
                      {request.assignedOperator.phone}
                    </p>
                  </div>
                ) : (
                  "Not assigned"
                )
              }
            />
          </div>
          <div className="sm:col-span-2">
            <DetailItem
              label="Collection notes"
              value={request.collectionNotes || "No collection notes"}
            />
          </div>
        </dl>

        {canManageRequest ? (
          <>
            <div className="space-y-3">
              <div className="space-y-2">
                <Label htmlFor="assign-operator">Assign operator</Label>
                <Select
                  items={operatorOptions}
                  value={selectedOperatorId || null}
                  onValueChange={(value) => setSelectedOperatorId(value ?? "")}
                >
                  <SelectTrigger id="assign-operator" className="w-full">
                    <SelectValue placeholder="Select an operator" />
                  </SelectTrigger>
                  <SelectContent>
                    {operators.map((operator) => (
                      <SelectItem key={operator._id} value={operator._id}>
                        {operator.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={handleSaveOperator}
                disabled={!selectedOperatorId}
              >
                Save
              </Button>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                type="button"
                onClick={() => void handleRequestStatus("approve")}
              >
                Approve
              </Button>

              <Dialog open={rejectOpen} onOpenChange={setRejectOpen}>
                <DialogTrigger
                  render={<Button type="button" variant="destructive" />}
                >
                  Reject
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Reject pickup request</DialogTitle>
                    <DialogDescription>
                      Provide a reason for rejecting this pickup request.
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-2">
                    <Label htmlFor="reject-reason">Reason</Label>
                    <Input
                      id="reject-reason"
                      placeholder="Enter rejection reason"
                      value={rejectReason}
                      onChange={(event) => setRejectReason(event.target.value)}
                    />
                  </div>

                  <DialogFooter>
                    <DialogClose
                      render={<Button type="button" variant="outline" />}
                    >
                      Cancel
                    </DialogClose>
                    <Button
                      type="button"
                      variant="destructive"
                      onClick={() => void handleRequestStatus("reject")}
                    >
                      Reject request
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </>
        ) : null}
      </CardContent>
    </Card>
  );
}
