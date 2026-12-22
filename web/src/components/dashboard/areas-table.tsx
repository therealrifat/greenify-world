import { AreaStatusBadge } from "@/components/dashboard/area-status-badge";
import { DeleteAreaDialog } from "@/components/dashboard/delete-area-dialog";
import { EditAreaDialog } from "@/components/dashboard/edit-area-dialog";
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

function AreaRowActions({ area }: { area: ServiceArea }) {
  return (
    <div className="flex justify-end gap-1">
      <EditAreaDialog area={area} />
      <DeleteAreaDialog area={area} />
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
              <AreaRowActions area={area} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
