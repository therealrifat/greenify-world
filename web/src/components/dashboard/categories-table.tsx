"use client";

import Image from "next/image";
import { Trash2 } from "lucide-react";

import { CategoryStatusBadge } from "@/components/dashboard/category-status-badge";
import { EditCategoryDialog } from "@/components/dashboard/edit-category-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Category } from "@/lib/categories";
import { formatCurrency } from "@/lib/request-pickup";
import { deleteCategory } from "@/lib/actions/admin";

type CategoriesTableProps = {
  categories: Category[];
};

async function handleDeleteCategory(categoryId: string) {


  const deleteResult = await deleteCategory(categoryId)
  console.log("Delete category id:", deleteResult);
}

function CategoryRowActions({ category }: { category: Category }) {
  return (
    <div className="flex justify-end gap-1">
      <EditCategoryDialog category={category} />
      <Dialog>
        <DialogTrigger
          render={
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={`Delete ${category.name}`}
              title="Delete"
            >
              <Trash2 />
            </Button>
          }
        />
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete category</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete &quot;{category.name}&quot;? This
              action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button type="button" variant="outline" />}>
              Cancel
            </DialogClose>
            <DialogClose
              onClick={() => handleDeleteCategory(category._id)}
              render={<Button type="button" variant="destructive" />}
            >
              Delete
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function CategoriesTable({ categories }: CategoriesTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>Image</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Price / kg</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {categories.map((category) => (
          <TableRow key={category._id}>
            <TableCell className="font-mono text-xs text-muted-foreground">
              {category._id}
            </TableCell>
            <TableCell>
              <Image
                src={category.imageUrl}
                alt={`${category.name} category`}
                width={40}
                height={40}
                unoptimized
                className="size-10 rounded-md object-cover ring-1 ring-border"
              />
            </TableCell>
            <TableCell className="font-medium">{category.name}</TableCell>
            <TableCell className="text-muted-foreground">
              {category.description}
            </TableCell>
            <TableCell>{formatCurrency(category.pricePerKg)}</TableCell>
            <TableCell>
              <CategoryStatusBadge status={category.status} />
            </TableCell>
            <TableCell className="text-right">
              <CategoryRowActions category={category} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
