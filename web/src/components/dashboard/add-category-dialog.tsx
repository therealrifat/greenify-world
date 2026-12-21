"use client"

import { Plus } from "lucide-react"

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

export function AddCategoryDialog() {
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
            Enter category details. This form is for display only.
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-4">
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
            <Button type="button">Create category</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
