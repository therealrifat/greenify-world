"use client"

import type { FormEvent } from "react"
import { Plus } from "lucide-react"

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
}

const DEMO_CATEGORY_IMAGE_URL = "/img/logo.png"

function getCategoryFormPayload(form: HTMLFormElement): CategoryFormPayload {
  const formData = new FormData(form)
  const statusValue = String(formData.get("status") ?? "active")

  return {
    name: String(formData.get("name") ?? ""),
    description: String(formData.get("description") ?? ""),
    pricePerKg: Number(formData.get("pricePerKg") ?? 0),
    status: statusValue === "inactive" ? "inactive" : "active",
    imageUrl: DEMO_CATEGORY_IMAGE_URL,
  }
}

export function AddCategoryDialog() {
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const payload = getCategoryFormPayload(event.currentTarget)
    const res = await addCategories(payload)
    console.log("Category payload:", payload, res)
  }

  return (
    <Dialog>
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
          <DialogDescription>
            Enter category details. The payload will be logged to the console.
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <CategoryFormFields idPrefix="add-category" />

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
