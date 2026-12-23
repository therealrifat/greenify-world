import { AddOperatorDialog } from "@/components/dashboard/add-operator-dialog";
import { OperatorsTable } from "@/components/dashboard/operators-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getOperators } from "@/lib/api/admin";

export default async function ManageOperators() {
  const operators = await getOperators();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold">Manage operators</h1>
          <p className="text-muted-foreground">
            View operator details and assigned collection counts.
          </p>
        </div>
        <AddOperatorDialog />
      </div>

      <Card>
        <CardHeader className="gap-2 border-b">
          <CardTitle>Operator details</CardTitle>
          <p className="text-sm text-muted-foreground">
            {operators.length} operators
          </p>
        </CardHeader>
        <CardContent className="p-0">
          <OperatorsTable operators={operators} />
        </CardContent>
      </Card>
    </div>
  );
}
