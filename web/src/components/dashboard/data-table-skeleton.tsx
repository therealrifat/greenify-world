import type { ReactNode } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

export type DataTableSkeletonColumn = {
  header: string;
  headClassName?: string;
  cellClassName?: string;
  cell?: ReactNode;
};

export function DataTableSkeleton({
  columns,
  rows = 6,
}: {
  columns: DataTableSkeletonColumn[];
  rows?: number;
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {columns.map((column) => (
            <TableHead key={column.header} className={column.headClassName}>
              {column.header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <TableRow key={rowIndex}>
            {columns.map((column, columnIndex) => (
              <TableCell
                key={`${column.header}-${columnIndex}`}
                className={cn(column.cellClassName)}
              >
                {column.cell ?? <Skeleton className="h-4 w-full max-w-28" />}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
