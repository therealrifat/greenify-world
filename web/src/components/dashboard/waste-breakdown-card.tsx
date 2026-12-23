import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency } from "@/lib/request-pickup";
import type { PickupRequestRecord } from "@/type/customer";

type WasteBreakdownCardProps = {
  request: PickupRequestRecord;
};

function getEstimatedWeightKg(items: PickupRequestRecord["items"]) {
  return items.reduce((sum, item) => sum + item.quantityKg, 0);
}

function getWasteCategories(items: PickupRequestRecord["items"]) {
  return Array.from(new Set(items.map((item) => item.name))).join(", ");
}

export function WasteBreakdownCard({ request }: WasteBreakdownCardProps) {
  const estimatedWeightKg = getEstimatedWeightKg(request.items);
  const wasteCategories = getWasteCategories(request.items);

  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Waste details breakdown</CardTitle>
        <p className="text-sm text-muted-foreground">
          Waste categories: {wasteCategories}
        </p>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Material</TableHead>
              <TableHead className="text-right">Estimated</TableHead>
              <TableHead className="text-right">Actual</TableHead>
              <TableHead className="text-right">Price / kg</TableHead>
              <TableHead className="text-right">Subtotal</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {request.items.map((item, index) => (
              <TableRow key={`${item.categoryId}-${index}`}>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell className="text-right">{item.quantityKg}</TableCell>
                <TableCell className="text-right">
                  {item.actualWeightKg === null ? "—" : item.actualWeightKg}
                </TableCell>
                <TableCell className="text-right">
                  {formatCurrency(item.unitPrice)}
                </TableCell>
                <TableCell className="text-right">
                  {formatCurrency(item.estimatedFee)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell>Total</TableCell>
              <TableCell className="text-right">{estimatedWeightKg}</TableCell>
              <TableCell className="text-right">
                {request.actualCollectedWeightKg === null
                  ? "Not collected yet"
                  : request.actualCollectedWeightKg}
              </TableCell>
              <TableCell className="text-right text-muted-foreground">—</TableCell>
              <TableCell className="text-right">
                {formatCurrency(request.estimatedCollectionFee)}
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </CardContent>
    </Card>
  );
}
