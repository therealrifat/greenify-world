"use client"

import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { Pencil } from "lucide-react"
import { toast } from "sonner"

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
  const [open, setOpen] = useState(false)
  const [imageUrl, setImageUrl] = useState<string | null>(category.imageUrl)
  const router = useRouter()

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
      imageUrl: imageUrl ?? category.imageUrl,
    }

    try {
      await updateCategory(category._id, payload)
      toast.success("Category updated successfully")
      setOpen(false)
      router.refresh()
    } catch (error) {
      console.error("Failed to update category:", error)
      toast.error("Failed to update category")
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen)
        if (nextOpen) setImageUrl(category.imageUrl)
      }}
    >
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
          <DialogDescription>Update category details.</DialogDescription>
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
            imageUrl={imageUrl}
            onImageUploadSuccess={setImageUrl}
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
