import { CustomerDashboardSummaryCards } from "@/components/dashboard/customer-dashboard-summary-cards";
import { CustomerRecentRequests } from "@/components/dashboard/customer-recent-requests";
import { CustomerRequestStatusOverview } from "@/components/dashboard/customer-request-status-overview";
import { DEMO_CUSTOMER_DASHBOARD_REQUESTS } from "./demo-data";

const SUMMARY_STATS = {
  totalRequests: 24,
  pendingRequests: 3,
  scheduledPickups: 5,
  completedCollections: 14,
  totalWasteCollectedKg: 186,
  totalAmountPaid: 12450,
};

const REQUEST_STATUS_OVERVIEW = [
  { label: "Requested", count: 3 },
  { label: "Approved", count: 2 },
  { label: "Scheduled", count: 5 },
  { label: "Collected", count: 0 },
  { label: "Awaiting Payment", count: 2 },
  { label: "Paid", count: 1 },
  { label: "Completed", count: 14 },
];

const CustomerDashboard = () => {
  const recentRequests = [...DEMO_CUSTOMER_DASHBOARD_REQUESTS]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">Customer Dashboard</h1>
        <p className="text-muted-foreground">
          Track your pickup activity, payments, and collection progress.
        </p>
      </div>

      <CustomerDashboardSummaryCards
        totalRequests={SUMMARY_STATS.totalRequests}
        pendingRequests={SUMMARY_STATS.pendingRequests}
        scheduledPickups={SUMMARY_STATS.scheduledPickups}
        completedCollections={SUMMARY_STATS.completedCollections}
        totalWasteCollectedKg={SUMMARY_STATS.totalWasteCollectedKg}
        totalAmountPaid={SUMMARY_STATS.totalAmountPaid}
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <CustomerRecentRequests requests={recentRequests} />
        <CustomerRequestStatusOverview items={REQUEST_STATUS_OVERVIEW} />
      </div>
    </div>
  );
};

export default CustomerDashboard;
