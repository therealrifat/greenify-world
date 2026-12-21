"use client"

import type { FormEvent } from "react"
import { Plus } from "lucide-react"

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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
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
          <div className="space-y-2">
            <Label htmlFor="category-name">Category</Label>
            <Input
              id="category-name"
              name="name"
              placeholder="e.g. Plastic"
              autoComplete="off"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category-description">Description</Label>
            <Textarea
              id="category-description"
              name="description"
              placeholder="Describe what items belong in this category"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category-price">Price / kg</Label>
            <Input
              id="category-price"
              name="pricePerKg"
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              inputMode="decimal"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category-status">Status</Label>
            <Select defaultValue="active" name="status">
              <SelectTrigger id="category-status" className="w-full">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="category-image">Image</Label>
            <Input
              id="category-image"
              name="image"
              type="file"
              accept="image/*"
            />
          </div>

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
