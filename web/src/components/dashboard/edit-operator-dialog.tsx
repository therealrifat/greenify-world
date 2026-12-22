"use client"

import type { FormEvent } from "react"
import { Pencil } from "lucide-react"

import { OperatorFormFields } from "@/components/dashboard/operator-form-fields"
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
import type { Operator, OperatorStatus } from "@/lib/operators"

type EditOperatorDialogProps = {
  operator: Operator
}

export function EditOperatorDialog({ operator }: EditOperatorDialogProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const statusValue = String(formData.get("status") ?? operator.status)

    const payload = {
      _id: operator._id,
      name: String(formData.get("name") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      status: (statusValue === "deactive" ? "deactive" : "active") as OperatorStatus,
    }

    console.log("Updated operator payload:", payload)
  }

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`Edit ${operator.name}`}
            title="Edit"
          >
            <Pencil />
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit operator</DialogTitle>
          <DialogDescription>Update operator details.</DialogDescription>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <OperatorFormFields
            idPrefix={`edit-operator-${operator._id}`}
            defaultValues={{
              name: operator.name,
              phone: operator.phone,
              status: operator.status,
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
