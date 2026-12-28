import { OperatorDashboardCharts } from "@/components/dashboard/operator-dashboard-charts";
import { OperatorDashboardSummaryCards } from "@/components/dashboard/operator-dashboard-summary-cards";
import { getOperatorDashboardData } from "@/lib/demo/operator-dashboard-data";

const OperatorDashboard = () => {
  // Demo data for now; replace getOperatorDashboardData() with MongoDB queries later.
  const data = getOperatorDashboardData();

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">Operator Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your assigned pickups, collections, and waste weight.
        </p>
      </div>

      <OperatorDashboardSummaryCards summary={data.summary} />
      <OperatorDashboardCharts data={data} />
    </div>
  );
};

export default OperatorDashboard;
