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
import type { OperatorStatus } from "@/lib/operators"

export type OperatorFormValues = {
  name: string
  phone: string
  status: OperatorStatus
}

type OperatorFormFieldsProps = {
  idPrefix: string
  defaultValues?: Partial<OperatorFormValues>
}

export function OperatorFormFields({
  idPrefix,
  defaultValues,
}: OperatorFormFieldsProps) {
  const nameId = `${idPrefix}-name`
  const phoneId = `${idPrefix}-phone`
  const statusId = `${idPrefix}-status`

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor={nameId}>Name</Label>
        <Input
          id={nameId}
          name="name"
          placeholder="e.g. Rahim Uddin"
          autoComplete="off"
          defaultValue={defaultValues?.name ?? ""}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor={phoneId}>Phone</Label>
        <Input
          id={phoneId}
          name="phone"
          placeholder="+880 1XXX-XXXXXX"
          autoComplete="off"
          defaultValue={defaultValues?.phone ?? ""}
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
            <SelectItem value="deactive">Deactive</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
