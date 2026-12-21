"use client"

import Image from "next/image"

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
import type { CategoryStatus } from "@/lib/categories"

export type CategoryFormValues = {
  name: string
  description: string
  pricePerKg: number | string
  status: CategoryStatus
  imageUrl?: string
}

type CategoryFormFieldsProps = {
  idPrefix: string
  values?: Partial<CategoryFormValues>
  showImagePreview?: boolean
}

export function CategoryFormFields({
  idPrefix,
  values,
  showImagePreview = false,
}: CategoryFormFieldsProps) {
  const nameId = `${idPrefix}-name`
  const descriptionId = `${idPrefix}-description`
  const priceId = `${idPrefix}-price`
  const statusId = `${idPrefix}-status`
  const imageId = `${idPrefix}-image`

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor={nameId}>Category</Label>
        <Input
          id={nameId}
          name="name"
          placeholder="e.g. Plastic"
          autoComplete="off"
          defaultValue={values?.name ?? ""}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor={descriptionId}>Description</Label>
        <Textarea
          id={descriptionId}
          name="description"
          placeholder="Describe what items belong in this category"
          defaultValue={values?.description ?? ""}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor={priceId}>Price / kg</Label>
        <Input
          id={priceId}
          name="pricePerKg"
          type="number"
          min="0"
          step="0.01"
          placeholder="0.00"
          inputMode="decimal"
          defaultValue={values?.pricePerKg ?? ""}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor={statusId}>Status</Label>
        <Select defaultValue={values?.status ?? "active"} name="status">
          <SelectTrigger id={statusId} className="w-full">
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor={imageId}>Image</Label>
        {showImagePreview && values?.imageUrl && (
          <Image
            src={values.imageUrl}
            alt={`${values.name ?? "Category"} preview`}
            width={48}
            height={48}
            unoptimized
            className="size-12 rounded-md object-cover ring-1 ring-border"
          />
        )}
        <Input id={imageId} name="image" type="file" accept="image/*" />
      </div>
    </div>
  )
}
