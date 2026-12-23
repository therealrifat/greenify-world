"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";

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
import type { Operator } from "@/lib/operators";
import { deleteOperator } from "@/lib/actions/admin";

type DeleteOperatorDialogProps = {
  operator: Operator;
};

export function DeleteOperatorDialog({ operator }: DeleteOperatorDialogProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  async function handleDeleteOperator(operatorId: string) {
    try {
      await deleteOperator(operatorId);
      toast.success("Operator deleted successfully");
      setOpen(false);
      router.refresh();
    } catch (error) {
      console.error("Failed to delete operator:", error);
      toast.error("Failed to delete operator");
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`Delete ${operator.name}`}
            title="Delete"
          >
            <Trash2 />
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete operator</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete &quot;{operator.name}&quot;? This
            action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button type="button" variant="outline" />}>
            Cancel
          </DialogClose>
          <Button
            type="button"
            variant="destructive"
            onClick={() => handleDeleteOperator(operator._id)}
          >
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
