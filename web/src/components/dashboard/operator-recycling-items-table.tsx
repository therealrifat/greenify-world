"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import {
  NonRecyclableWeightDisplay,
  ProcessingNotesField,
  ProcessingStatusSelect,
  RecyclableWeightField,
  RecyclingCenterSelect,
} from "@/components/dashboard/recycling-processing-fields";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  formatWeight,
  getNonRecyclableWeight,
  getRecyclingProcessingKey,
  isRecyclableWeightInvalid,
  parseOptionalWeight,
} from "@/lib/recycling";
import type {
  RecyclingCenterOption,
  RecyclingProcessingStatus,
  RecyclingRecord,
} from "@/type/customer";
import { postRecycleRecord } from "@/lib/actions/admin";

type OperatorRecyclingItemsTableProps = {
  record: RecyclingRecord;
  centers: RecyclingCenterOption[];
};

export function OperatorRecyclingItemsTable({
  record,
  centers,
}: OperatorRecyclingItemsTableProps) {
  const [recyclableByRow, setRecyclableByRow] = useState<Record<string, string>>(
    {},
  );
  const [notesByRecord, setNotesByRecord] = useState<Record<string, string>>({});
  const [centerByRecord, setCenterByRecord] = useState<Record<string, string>>(
    {},
  );
  const [processingStatusByRecord, setProcessingStatusByRecord] = useState<
    Record<string, RecyclingProcessingStatus>
  >({});
  const { data: session } = authClient.useSession();
  const loggedUserId = session?.user?.id ?? "";
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();

  const rows = record.items.map((item, index) => {
    const key = getRecyclingProcessingKey(record._id, index);
    const recyclableInput = recyclableByRow[key] ?? "";

    return {
      key,
      item,
      recyclableInput,
      nonRecyclableKg: getNonRecyclableWeight(
        item.actualWeightKg,
        recyclableInput,
      ),
      isInvalid: isRecyclableWeightInvalid(
        item.actualWeightKg,
        recyclableInput,
      ),
    };
  });

  const enteredRows = rows.filter(
    (row) => parseOptionalWeight(row.recyclableInput) !== null,
  );
  const totalRecyclable = enteredRows.reduce(
    (sum, row) => sum + (parseOptionalWeight(row.recyclableInput) ?? 0),
    0,
  );
  const totalNonRecyclable = enteredRows.reduce(
    (sum, row) => sum + (row.nonRecyclableKg ?? 0),
    0,
  );

  const handleSaveRecyclingRecord = async () => {
    const payload = {
      _id: record._id,
      loggedUserId,
      totalRecycleWeight: totalRecyclable,
      totalNonRecycleWeight: totalNonRecyclable,
      recyclingCenter: centerByRecord[record._id] ?? null,
      recyclingNote: notesByRecord[record._id] ?? "",
      processingStatus: processingStatusByRecord[record._id] ?? "PENDING",
      request: "COMPLETED",
    };

    console.log("Save recycling record:", payload);

    try {
      setIsSaving(true);
      await postRecycleRecord(payload);

      toast.success("Recycling record saved successfully");
      router.refresh();
    } catch (error) {
      console.error("Failed to save recycling record:", error);
      toast.error("Failed to save recycling record");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="overflow-x-auto rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Material</TableHead>
              <TableHead className="text-right">Actual Weight</TableHead>
              <TableHead className="text-right">Recyclable</TableHead>
              <TableHead className="text-right">Non Recycleable</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.key}>
                <TableCell className="font-medium">{row.item.name}</TableCell>
                <TableCell className="text-right">
                  {formatWeight(row.item.actualWeightKg)} kg
                </TableCell>
                <TableCell className="text-right">
                  <RecyclableWeightField
                    id={`recyclable-weight-${row.key}`}
                    material={row.item.name}
                    maxWeightKg={row.item.actualWeightKg}
                    value={row.recyclableInput}
                    onChange={(value) =>
                      setRecyclableByRow((previous) => ({
                        ...previous,
                        [row.key]: value,
                      }))
                    }
                  />
                </TableCell>
                <TableCell className="text-right">
                  <NonRecyclableWeightDisplay
                    weightKg={row.nonRecyclableKg}
                    isInvalid={row.isInvalid}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={3}>Total Recycleabe</TableCell>
              <TableCell className="text-right font-medium">
                {formatWeight(totalRecyclable)} kg
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell colSpan={3}>Non Recycleable</TableCell>
              <TableCell className="text-right font-medium">
                {formatWeight(totalNonRecyclable)} kg
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <ProcessingNotesField
          id={`processing-notes-${record._id}`}
          value={notesByRecord[record._id] ?? ""}
          onChange={(value) =>
            setNotesByRecord((previous) => ({
              ...previous,
              [record._id]: value,
            }))
          }
        />
        <RecyclingCenterSelect
          id={`recycling-center-${record._id}`}
          centers={centers}
          value={centerByRecord[record._id] ?? ""}
          onChange={(value) =>
            setCenterByRecord((previous) => ({
              ...previous,
              [record._id]: value,
            }))
          }
        />
        <ProcessingStatusSelect
          id={`processing-status-${record._id}`}
          value={processingStatusByRecord[record._id] ?? "PENDING"}
          onChange={(value) =>
            setProcessingStatusByRecord((previous) => ({
              ...previous,
              [record._id]: value,
            }))
          }
        />
        <div className="flex items-end justify-end">
          <Button
            type="button"
            onClick={handleSaveRecyclingRecord}
            disabled={isSaving}
          >
            {isSaving ? "Saving..." : "Save Recycling Record"}
          </Button>
        </div>
      </div>
    </div>
  );
}
