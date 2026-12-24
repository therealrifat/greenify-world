"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { DetailItem } from "@/components/dashboard/request-detail-item";
import { StatusBadge } from "@/components/dashboard/request-status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatCurrency, PICKUP_TIME_SLOTS } from "@/lib/request-pickup";
import type { PickupRequestRecord } from "@/type/customer";
import { updatePickupDate } from "@/lib/actions/admin";

type PickupRequestStatusCardProps = {
  request: PickupRequestRecord;
};

function toDateInputValue(value: string) {
  if (!value) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
}

export function PickupRequestStatusCard({
  request,
}: PickupRequestStatusCardProps) {
  const [pickupDate, setPickupDate] = useState(toDateInputValue(request.pickupDate));
  const [timeSlot, setTimeSlot] = useState(request.timeSlot);
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();

  const canSchedule = request.request === "APPROVED";

  const handleScheduleUpdate = async () => {
    const payload = {
      requestId: request._id,
      pickupDate,
      timeSlot,
      request: "SCHEDULED",
    };

    console.log("Update pickup schedule:", payload);

    try {
      setIsSaving(true);
      await updatePickupDate(payload);

      toast.success("Pickup request scheduled successfully");
      router.refresh();
    } catch (error) {
      console.error("Failed to update pickup schedule:", error);
      toast.error("Failed to update pickup schedule");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Status & payment</CardTitle>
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

        {canSchedule ? (
          <div className="space-y-4 border-t pt-6">
            <div className="space-y-1">
              <p className="text-sm font-medium">Schedule pickup</p>
              <p className="text-sm text-muted-foreground">
                Set the pickup date and time slot for this approved request.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="operator-pickup-date">Pickup date</Label>
              <Input
                id="operator-pickup-date"
                type="date"
                value={pickupDate}
                onChange={(event) => setPickupDate(event.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="operator-pickup-slot">Time slot</Label>
              <Select
                value={timeSlot || null}
                onValueChange={(nextValue) => setTimeSlot(nextValue ?? "")}
              >
                <SelectTrigger id="operator-pickup-slot" className="w-full">
                  <SelectValue placeholder="Select a time slot" />
                </SelectTrigger>
                <SelectContent>
                  {PICKUP_TIME_SLOTS.map((slot) => (
                    <SelectItem key={slot} value={slot}>
                      {slot}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              className="w-full"
              onClick={handleScheduleUpdate}
              disabled={!pickupDate || !timeSlot || isSaving}
            >
              {isSaving ? "Saving..." : "Save schedule"}
            </Button>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
