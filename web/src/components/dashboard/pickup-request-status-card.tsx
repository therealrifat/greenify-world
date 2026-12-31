"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { useCollectionRecording } from "@/components/dashboard/collection-recording-context";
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
import { ImageUpload } from "@/components/upload/image-upload";
import {
  getCollectionRowKey,
  getFinalCollectionFee,
} from "@/lib/collection-recording";
import { formatCurrency, PICKUP_TIME_SLOTS } from "@/lib/request-pickup";
import type { PickupRequestRecord } from "@/type/customer";
import { createInvoice, updateActualWeight, updatePickupDate } from "@/lib/actions/admin";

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
  const [isSavingWeight, setIsSavingWeight] = useState(false);
  const [isCreatingInvoice, setIsCreatingInvoice] = useState(false);
  const router = useRouter();
  const recording = useCollectionRecording();
  const isRecording = Boolean(recording?.isRecording);

  const canSchedule = request.request === "APPROVED";
  const canRecordCollections = request.request === "SCHEDULED";
  const canCreateInvoice = request.request === "COLLECTED";

  const finalCollectionFee = getFinalCollectionFee(
    request.items,
    recording?.actualWeights ?? {},
  );

  const canSaveWeight = request.items.every((item, index) => {
    const rawValue =
      recording?.actualWeights[getCollectionRowKey(item.categoryId, index)] ?? "";
    const value = Number(rawValue);
    return rawValue.trim() !== "" && Number.isFinite(value) && value >= 0;
  });

  const handleSaveWeight = async () => {
    const payload = {
      requestId: request._id,
      items: request.items.map((item, index) => ({
        categoryId: item.categoryId,
        actualWeightKg: Number(
          recording?.actualWeights[getCollectionRowKey(item.categoryId, index)] ?? 0,
        ),
      })),
      finalCollectionFee,
      request: "COLLECTED",
    };

    console.log("Record collections:", payload);

    try {
      setIsSavingWeight(true);
      await updateActualWeight(payload);

      toast.success("Collection recorded successfully");
      router.refresh();
    } catch (error) {
      console.error("Failed to record collection:", error);
      toast.error("Failed to record collection");
    } finally {
      setIsSavingWeight(false);
    }
  };

  const handleCreateInvoice = async () => {
    const payload = {
      requestId: request._id,
      request: "AWAITING_PAYMENT",
    };

    console.log("Create invoice:", payload);

    try {
      setIsCreatingInvoice(true);
      await createInvoice(payload);

      toast.success("Invoice created successfully");
      router.refresh();
    } catch (error) {
      console.error("Failed to create invoice:", error);
      toast.error("Failed to create invoice");
    } finally {
      setIsCreatingInvoice(false);
    }
  };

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
              isRecording
                ? formatCurrency(finalCollectionFee)
                : request.finalCollectionFee === null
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

        {canRecordCollections ? (
          <div className="space-y-3 border-t pt-6">
            {isRecording ? (
              <>
                <div className="space-y-2">
                  <Label>Collection proof</Label>
                  <ImageUpload label="Upload proof" />
                </div>
                <Button
                  type="button"
                  className="w-full"
                  onClick={handleSaveWeight}
                  disabled={!canSaveWeight || isSavingWeight}
                >
                  {isSavingWeight ? "Saving..." : "Save weight"}
                </Button>
                <Button
                  type="button"
                  className="w-full"
                  variant="outline"
                  disabled={isSavingWeight}
                  onClick={() => recording?.cancelRecording()}
                >
                  Cancel
                </Button>
              </>
            ) : (
              <Button
                type="button"
                className="w-full"
                variant="outline"
                onClick={() => recording?.startRecording(request.items)}
              >
                Record collections
              </Button>
            )}
          </div>
        ) : null}

        {canCreateInvoice ? (
          <div className="border-t pt-6">
            <Button
              type="button"
              className="w-full"
              onClick={handleCreateInvoice}
              disabled={isCreatingInvoice}
            >
              {isCreatingInvoice ? "Creating..." : "Create Invoice"}
            </Button>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
