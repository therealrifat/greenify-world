import { AdminDashboardCharts } from "@/components/dashboard/admin-dashboard-charts";
import { AdminDashboardSummaryCards } from "@/components/dashboard/admin-dashboard-summary-cards";
import { getDashbordSummary } from "@/lib/api/admin";
import { getAdminDashboardData } from "@/lib/demo/admin-dashboard-data";

const AdminDashboard = async() => {
  // Demo data for now; replace getAdminDashboardData() with DB queries later.
  const data = getAdminDashboardData();
  const adminDashboradSummary = await getDashbordSummary()
  console.log(adminDashboradSummary)

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of customers, collections, revenue, and recycling impact.
        </p>
      </div>

      <AdminDashboardSummaryCards summary={adminDashboradSummary} />
      <AdminDashboardCharts data={data} />
    </div>
  );
};

export default AdminDashboard;
