"use client"

import type { FormEvent } from "react"
import { Pencil } from "lucide-react"

import { CategoryFormFields } from "@/components/dashboard/category-form-fields"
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
import type { Category } from "@/lib/categories"
import { updateCategory } from "@/lib/actions/admin"

type EditCategoryDialogProps = {
  category: Category
}

export function EditCategoryDialog({ category }: EditCategoryDialogProps) {
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const statusValue = String(formData.get("status") ?? category.status)

    const payload: Category = {
      _id: category._id,
      name: String(formData.get("name") ?? ""),
      description: String(formData.get("description") ?? ""),
      pricePerKg: Number(formData.get("pricePerKg") ?? 0),
      status: statusValue === "inactive" ? "inactive" : "active",
      imageUrl: category.imageUrl,
    }

    console.log("Updated category payload:", payload)

    const result = await updateCategory(category._id, payload)
    console.log("result", result)
  }

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`Edit ${category.name}`}
            title="Edit"
          >
            <Pencil />
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit category</DialogTitle>
          <DialogDescription>
            Update category details. The payload will be logged to the console.
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <CategoryFormFields
            idPrefix={`edit-category-${category._id}`}
            values={{
              name: category.name,
              description: category.description,
              pricePerKg: category.pricePerKg,
              status: category.status,
              imageUrl: category.imageUrl,
            }}
            showImagePreview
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
