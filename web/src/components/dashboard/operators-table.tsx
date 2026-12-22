import { Trash2 } from "lucide-react";

import { EditOperatorDialog } from "@/components/dashboard/edit-operator-dialog";
import { OperatorStatusBadge } from "@/components/dashboard/operator-status-badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Operator } from "@/lib/operators";

type OperatorsTableProps = {
  operators: Operator[];
};

function OperatorRowActions({ operator }: { operator: Operator }) {
  return (
    <div className="flex justify-end gap-1">
      <EditOperatorDialog operator={operator} />
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={`Delete ${operator.name}`}
        title="Delete"
      >
        <Trash2 />
      </Button>
    </div>
  );
}

export function OperatorsTable({ operators }: OperatorsTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Phone</TableHead>
          <TableHead>Assigned collections</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {operators.map((operator) => (
          <TableRow key={operator._id}>
            <TableCell className="font-mono text-xs text-muted-foreground">
              {operator._id}
            </TableCell>
            <TableCell className="font-medium">{operator.name}</TableCell>
            <TableCell className="text-muted-foreground">
              {operator.email}
            </TableCell>
            <TableCell>{operator.phone}</TableCell>
            <TableCell>{operator.assignedCollections}</TableCell>
            <TableCell>
              <OperatorStatusBadge status={operator.status} />
            </TableCell>
            <TableCell className="text-right">
              <OperatorRowActions operator={operator} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
