import { Pencil, Trash2 } from "lucide-react";

import { AreaStatusBadge } from "@/components/dashboard/area-status-badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ServiceArea } from "@/lib/areas";

type AreasTableProps = {
  areas: ServiceArea[];
};

function AreaRowActions({ areaName }: { areaName: string }) {
  return (
    <div className="flex justify-end gap-1">
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={`Edit ${areaName}`}
        title="Edit"
      >
        <Pencil />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={`Delete ${areaName}`}
        title="Delete"
      >
        <Trash2 />
      </Button>
    </div>
  );
}

export function AreasTable({ areas }: AreasTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>Area name</TableHead>
          <TableHead>City or district</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {areas.map((area) => (
          <TableRow key={area._id}>
            <TableCell className="font-mono text-xs text-muted-foreground">
              {area._id}
            </TableCell>
            <TableCell className="font-medium">{area.name}</TableCell>
            <TableCell>{area.cityOrDistrict}</TableCell>
            <TableCell className="text-muted-foreground">
              {area.description}
            </TableCell>
            <TableCell>
              <AreaStatusBadge status={area.status} />
            </TableCell>
            <TableCell className="text-right">
              <AreaRowActions areaName={area.name} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
