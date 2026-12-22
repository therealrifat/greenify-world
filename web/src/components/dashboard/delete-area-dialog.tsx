"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Trash2 } from "lucide-react"
import { toast } from "sonner"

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
import { deleteServiceArea } from "@/lib/actions/admin"

type DeleteAreaDialogProps = {
  area: ServiceArea
}

export function DeleteAreaDialog({ area }: DeleteAreaDialogProps) {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  async function handleDeleteArea(areaId: string) {
    try {
      await deleteServiceArea(areaId)
      toast.success("Service area deleted successfully")
      setOpen(false)
      router.refresh()
    } catch (error) {
      console.error("Failed to delete service area:", error)
      toast.error("Failed to delete service area")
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
            aria-label={`Delete ${area.name}`}
            title="Delete"
          >
            <Trash2 />
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete service area</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete &quot;{area.name}&quot;? This action
            cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button type="button" variant="outline" />}>
            Cancel
          </DialogClose>
          <Button
            type="button"
            variant="destructive"
            onClick={() => handleDeleteArea(area._id)}
          >
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
