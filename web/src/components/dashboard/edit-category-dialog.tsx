"use client"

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

type EditCategoryDialogProps = {
  category: Category
}

export function EditCategoryDialog({ category }: EditCategoryDialogProps) {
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
            Update category details. This form is for display only.
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-4">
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
            <Button type="button">Save changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
