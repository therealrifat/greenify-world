"use client"

import type { FormEvent } from "react"
import { Pencil } from "lucide-react"

import { AreaFormFields } from "@/components/dashboard/area-form-fields"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import type { ServiceArea } from "@/lib/areas"

type EditAreaDialogProps = {
  area: ServiceArea
}

export function EditAreaDialog({ area }: EditAreaDialogProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const statusValue = String(formData.get("status") ?? area.status)

    const payload: ServiceArea = {
      _id: area._id,
      name: String(formData.get("name") ?? ""),
      cityOrDistrict: String(formData.get("cityOrDistrict") ?? ""),
      description: String(formData.get("description") ?? ""),
      status: statusValue === "inactive" ? "inactive" : "active",
    }

    console.log("Updated area payload:", payload)
  }

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`Edit ${area.name}`}
            title="Edit"
          >
            <Pencil />
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit service area</DialogTitle>
          <DialogDescription>Update service area details.</DialogDescription>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <AreaFormFields
            idPrefix={`edit-area-${area._id}`}
            defaultValues={{
              name: area.name,
              cityOrDistrict: area.cityOrDistrict,
              description: area.description,
              status: area.status,
            }}
          />

          <DialogFooter>
            <DialogClose
              render={<Button type="button" variant="outline" />}
            >
              Cancel
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
