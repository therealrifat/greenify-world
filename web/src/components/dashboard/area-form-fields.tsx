"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import type { AreaStatus } from "@/lib/areas"

export type AreaFormValues = {
  name: string
  cityOrDistrict: string
  description: string
  status: AreaStatus
}

type AreaFormFieldsProps = {
  idPrefix: string
  defaultValues?: Partial<AreaFormValues>
}

export function AreaFormFields({
  idPrefix,
  defaultValues,
}: AreaFormFieldsProps) {
  const nameId = `${idPrefix}-name`
  const cityId = `${idPrefix}-city`
  const descriptionId = `${idPrefix}-description`
  const statusId = `${idPrefix}-status`

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor={nameId}>Area name</Label>
        <Input
          id={nameId}
          name="name"
          placeholder="e.g. Dhaka South"
          autoComplete="off"
          defaultValue={defaultValues?.name ?? ""}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor={cityId}>City or district</Label>
        <Input
          id={cityId}
          name="cityOrDistrict"
          placeholder="e.g. Dhaka"
          autoComplete="off"
          defaultValue={defaultValues?.cityOrDistrict ?? ""}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor={descriptionId}>Description</Label>
        <Textarea
          id={descriptionId}
          name="description"
          placeholder="e.g. Southern Dhaka service coverage area."
          defaultValue={defaultValues?.description ?? ""}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor={statusId}>Status</Label>
        <Select defaultValue={defaultValues?.status ?? "active"} name="status">
          <SelectTrigger id={statusId} className="w-full">
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
