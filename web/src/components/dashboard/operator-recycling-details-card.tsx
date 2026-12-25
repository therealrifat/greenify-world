import { OperatorRecyclingItemsTable } from "@/components/dashboard/operator-recycling-items-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatRequestId } from "@/lib/pickup-request-format";
import { formatWeight } from "@/lib/recycling";
import type { RecyclingCenterOption, RecyclingRecord } from "@/type/customer";

type OperatorRecyclingDetailsCardProps = {
  record: RecyclingRecord;
  centers: RecyclingCenterOption[];
};

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-sm font-medium">{value}</dd>
    </div>
  );
}

export function OperatorRecyclingDetailsCard({
  record,
  centers,
}: OperatorRecyclingDetailsCardProps) {
  return (
    <Card className="h-full">
      <CardHeader className="gap-2 border-b">
        <CardTitle>Collection details</CardTitle>
        <p className="text-sm text-muted-foreground">
          Collection #{formatRequestId(record._id)}
        </p>
      </CardHeader>
      <CardContent className="space-y-6 pt-6">
        <dl className="grid gap-4 sm:grid-cols-3">
          <DetailItem
            label="Collection Id"
            value={formatRequestId(record._id)}
          />
          <DetailItem label="Customer name" value={record.customerName} />
          <DetailItem
            label="Total weight"
            value={`${formatWeight(record.actualTotalWeight)} kg`}
          />
        </dl>

        <OperatorRecyclingItemsTable record={record} centers={centers} />
      </CardContent>
    </Card>
  );
}
