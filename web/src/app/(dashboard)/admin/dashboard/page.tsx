import { AdminDashboardCharts } from "@/components/dashboard/admin-dashboard-charts";
import { AdminDashboardSummaryCards } from "@/components/dashboard/admin-dashboard-summary-cards";
import { getDashbordCharts, getDashbordSummary } from "@/lib/api/admin";
import { getUserSessionServer } from "@/lib/core/session-server";


const AdminDashboard = async () => {
  const adminDashboradSummary = await getDashbordSummary();
  const adminDashboradChart = await getDashbordCharts();
  const session = await getUserSessionServer()
  console.log("my session ",session)

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of customers, collections, revenue, and recycling impact.
        </p>
      </div>

      <AdminDashboardSummaryCards summary={adminDashboradSummary} />
      <AdminDashboardCharts data={adminDashboradChart} />
    </div>
  );
};

export default AdminDashboard;
