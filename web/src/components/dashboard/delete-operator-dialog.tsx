"use client";

import { Trash2 } from "lucide-react";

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

async function handleDeleteOperator(operatorId: string) {
  const res = await deleteOperator(operatorId)
  console.log("Delete operator id:", operatorId, res);
}

export function DeleteOperatorDialog({ operator }: DeleteOperatorDialogProps) {
  return (
    <Dialog>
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
          <DialogClose
            onClick={() => handleDeleteOperator(operator._id)}
            render={<Button type="button" variant="destructive" />}
          >
            Delete
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
