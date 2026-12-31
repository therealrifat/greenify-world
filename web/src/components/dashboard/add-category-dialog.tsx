"use client"

import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { Plus } from "lucide-react"
import { toast } from "sonner"

import { CategoryFormFields } from "@/components/dashboard/category-form-fields"
import type { CategoryStatus } from "@/lib/categories"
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
import { addCategories } from "@/lib/actions/admin"

type CategoryFormPayload = {
  name: string
  description: string
  pricePerKg: number
  status: CategoryStatus
  imageUrl: string
  createdAt: string
}

const DEMO_CATEGORY_IMAGE_URL = "/img/logo.png"

function getCategoryFormPayload(
  form: HTMLFormElement,
  imageUrl: string | null,
): CategoryFormPayload {
  const formData = new FormData(form)
  const statusValue = String(formData.get("status") ?? "active")

  return {
    name: String(formData.get("name") ?? ""),
    description: String(formData.get("description") ?? ""),
    pricePerKg: Number(formData.get("pricePerKg") ?? 0),
    status: statusValue === "inactive" ? "inactive" : "active",
    imageUrl: imageUrl ?? DEMO_CATEGORY_IMAGE_URL,
    createdAt: new Date().toISOString()
  }
}

export function AddCategoryDialog() {
  const [open, setOpen] = useState(false)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const router = useRouter()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const payload = getCategoryFormPayload(event.currentTarget, imageUrl)

    try {
      await addCategories(payload)
      toast.success("Category added successfully")
      setOpen(false)
      router.refresh()
    } catch (error) {
      console.error("Failed to add category:", error)
      toast.error("Failed to add category")
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen)
        if (nextOpen) setImageUrl(null)
      }}
    >
      <DialogTrigger
        render={
          <Button type="button">
            <Plus />
            Add category
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add category</DialogTitle>
          <DialogDescription>Enter category details.</DialogDescription>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <CategoryFormFields
            idPrefix="add-category"
            imageUrl={imageUrl}
            onImageUploadSuccess={setImageUrl}
          />

          <DialogFooter>
            <DialogClose
              render={<Button type="button" variant="outline" />}
            >
              Cancel
            </DialogClose>
            <Button type="submit">Create category</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
