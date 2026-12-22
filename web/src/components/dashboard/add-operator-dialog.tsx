"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createOperator } from "@/lib/actions/operator";

export function AddOperatorDialog() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      password: String(formData.get("temporaryPassword") ?? ""),
    };

    try {
      await createOperator(payload);
      toast.success("Operator created successfully");
      setOpen(false);
      router.refresh();
    } catch (error) {
      console.error("Failed to create operator:", error);
      toast.error("Failed to create operator");
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button type="button">
            <Plus />
            Add operator
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add operator</DialogTitle>
          <DialogDescription>Enter operator details.</DialogDescription>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="operator-name">Name</Label>
            <Input
              id="operator-name"
              name="name"
              placeholder="e.g. Rahim Uddin"
              autoComplete="off"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="operator-email">Email</Label>
            <Input
              id="operator-email"
              name="email"
              type="email"
              placeholder="operator@greenify.world"
              autoComplete="off"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="operator-phone">Phone</Label>
            <Input
              id="operator-phone"
              name="phone"
              placeholder="+880 1XXX-XXXXXX"
              autoComplete="off"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="operator-password">Temporary password</Label>
            <Input
              id="operator-password"
              name="temporaryPassword"
              type="password"
              placeholder="Enter temporary password"
              autoComplete="new-password"
            />
          </div>

          <DialogFooter>
            <DialogClose render={<Button type="button" variant="outline" />}>
              Cancel
            </DialogClose>
            <Button type="submit">Create operator</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
