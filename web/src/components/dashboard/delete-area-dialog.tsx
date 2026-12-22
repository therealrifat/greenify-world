"use client"

import { Trash2 } from "lucide-react"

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

async function handleDeleteArea(areaId: string) {
const res = await deleteServiceArea(areaId)

  console.log("Delete area id:", areaId, res)

}

export function DeleteAreaDialog({ area }: DeleteAreaDialogProps) {
  return (
    <Dialog>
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
          <DialogClose
            onClick={() => handleDeleteArea(area._id)}
            render={<Button type="button" variant="destructive" />}
          >
            Delete
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
