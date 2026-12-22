"use client";

import type { FormEvent } from "react";
import { Plus } from "lucide-react";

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { OperatorStatus } from "@/lib/operators";
import { createOperator } from "@/lib/actions/operator";

export function AddOperatorDialog() {
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const statusValue = String(formData.get("status") ?? "active");

    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      password: String(formData.get("temporaryPassword") ?? ""),
      status: (statusValue === "deactive"
        ? "deactive"
        : "active") as OperatorStatus,
    };

    console.log("Operator payload:", payload);
    const result = await createOperator(payload);

    console.log(result);
  }

  return (
    <Dialog>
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

          <div className="space-y-2">
            <Label htmlFor="operator-status">Status</Label>
            <Select defaultValue="active" name="status">
              <SelectTrigger id="operator-status" className="w-full">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="deactive">Deactive</SelectItem>
              </SelectContent>
            </Select>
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
