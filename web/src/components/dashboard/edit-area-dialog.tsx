"use client"

import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { Pencil } from "lucide-react"
import { toast } from "sonner"

import {
  AreaFormFields,
  type AreaFormValues,
} from "@/components/dashboard/area-form-fields"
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
import { updateServiceArea } from "@/lib/actions/admin"

type EditAreaDialogProps = {
  area: ServiceArea
}

export function EditAreaDialog({ area }: EditAreaDialogProps) {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const statusValue = String(formData.get("status") ?? area.status)

    const payload: AreaFormValues = {
      name: String(formData.get("name") ?? ""),
      cityOrDistrict: String(formData.get("cityOrDistrict") ?? ""),
      description: String(formData.get("description") ?? ""),
      status: statusValue === "inactive" ? "inactive" : "active",
    }

    try {
      await updateServiceArea(area._id, payload)
      toast.success("Service area updated successfully")
      setOpen(false)
      router.refresh()
    } catch (error) {
      console.error("Failed to update service area:", error)
      toast.error("Failed to update service area")
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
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
