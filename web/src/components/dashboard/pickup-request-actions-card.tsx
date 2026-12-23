"use client";

import { useState } from "react";
import { toast } from "sonner";

import { StatusBadge } from "@/components/dashboard/request-status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { assignOperator } from "@/lib/actions/admin";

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

  function handleApprove() {
    console.log("APPROVED", request._id);
  }

  function handleReject() {
    console.log("REJECTED", request._id);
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
              label="Collection notes"
              value={request.collectionNotes || "No collection notes"}
            />
          </div>
        </dl>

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
          <Button type="button" onClick={handleApprove}>
            Approve
          </Button>
          <Button type="button" variant="destructive" onClick={handleReject}>
            Reject
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
