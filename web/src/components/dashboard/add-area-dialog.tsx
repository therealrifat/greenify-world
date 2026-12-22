"use client"

import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { Plus } from "lucide-react"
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
import { addServiceArea } from "@/lib/actions/admin"

export function AddAreaDialog() {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const statusValue = String(formData.get("status") ?? "active")

    const payload: AreaFormValues = {
      name: String(formData.get("name") ?? ""),
      cityOrDistrict: String(formData.get("cityOrDistrict") ?? ""),
      description: String(formData.get("description") ?? ""),
      status: statusValue === "inactive" ? "inactive" : "active",
    }

    try {
      const res = await addServiceArea(payload)
      console.log("Area payload:", payload, res)
      toast.success("Service area added successfully")
      setOpen(false)
      router.refresh()
    } catch (error) {
      console.error("Failed to add service area:", error)
      toast.error("Failed to add service area")
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button type="button">
            <Plus />
            Add service area
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add service area</DialogTitle>
          <DialogDescription>Enter service area details.</DialogDescription>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <AreaFormFields idPrefix="add-area" />

          <DialogFooter>
            <DialogClose
              render={<Button type="button" variant="outline" />}
            >
              Cancel
            </DialogClose>
            <Button type="submit">Create service area</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}