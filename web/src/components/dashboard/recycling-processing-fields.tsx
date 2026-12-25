"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  clampRecyclableWeight,
  formatWeight,
  RECYCLING_PROCESSING_STATUSES,
} from "@/lib/recycling";
import type {
  RecyclingCenterOption,
  RecyclingProcessingStatus,
} from "@/type/customer";

type ProcessingNotesFieldProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
};

export function ProcessingNotesField({
  id,
  value,
  onChange,
}: ProcessingNotesFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>Processing notes</Label>
      <Input
        id={id}
        type="text"
        placeholder="Add processing notes"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

type RecyclableWeightFieldProps = {
  id: string;
  material: string;
  maxWeightKg: number;
  value: string;
  onChange: (value: string) => void;
};

export function RecyclableWeightField({
  id,
  material,
  maxWeightKg,
  value,
  onChange,
}: RecyclableWeightFieldProps) {
  return (
    <Input
      id={id}
      type="number"
      min="0"
      max={maxWeightKg}
      step="any"
      aria-label={`Recyclable weight for ${material}`}
      placeholder="0"
      className="ml-auto w-24 text-right"
      value={value}
      onChange={(event) =>
        onChange(clampRecyclableWeight(event.target.value, maxWeightKg))
      }
    />
  );
}

type NonRecyclableWeightDisplayProps = {
  weightKg: number | null;
  isInvalid: boolean;
};

export function NonRecyclableWeightDisplay({
  weightKg,
  isInvalid,
}: NonRecyclableWeightDisplayProps) {
  return (
    <div className="space-y-1">
      <p className={isInvalid ? "text-destructive" : "font-medium"}>
        {weightKg === null ? "—" : `${formatWeight(weightKg)} kg`}
      </p>
      {isInvalid ? (
        <p className="text-xs text-destructive">
          Recyclable cannot exceed actual weight
        </p>
      ) : null}
    </div>
  );
}

type RecyclingCenterSelectProps = {
  id: string;
  centers: RecyclingCenterOption[];
  value: string;
  onChange: (value: string) => void;
};

export function RecyclingCenterSelect({
  id,
  centers,
  value,
  onChange,
}: RecyclingCenterSelectProps) {
  const activeCenters = centers.filter((center) => center.status === "active");

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>Selected recycling center</Label>
      <Select
        items={activeCenters}
        value={value || null}
        onValueChange={(nextValue) => onChange(nextValue ?? "")}
      >
        <SelectTrigger id={id} className="w-full max-w-sm">
          <SelectValue placeholder="Select an active recycling center" />
        </SelectTrigger>
        <SelectContent>
          {activeCenters.map((center) => (
            <SelectItem key={center.value} value={center.value}>
              {center.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

type ProcessingStatusSelectProps = {
  id: string;
  value: RecyclingProcessingStatus;
  onChange: (value: RecyclingProcessingStatus) => void;
};

export function ProcessingStatusSelect({
  id,
  value,
  onChange,
}: ProcessingStatusSelectProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>Processing status</Label>
      <Select
        value={value}
        onValueChange={(nextValue) =>
          onChange(nextValue as RecyclingProcessingStatus)
        }
      >
        <SelectTrigger id={id} className="w-full max-w-sm">
          <SelectValue placeholder="Select processing status" />
        </SelectTrigger>
        <SelectContent>
          {RECYCLING_PROCESSING_STATUSES.map((status) => (
            <SelectItem key={status} value={status}>
              {status}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
