export type AdminDashboardSummary = {
  totalCustomers: number;
  totalOperators: number;
  totalCollectionRequests: number;
  pendingRequests: number;
  scheduledPickups: number;
  completedRequests: number;
  totalWasteCollectedKg: number;
  totalRecycledWasteKg: number;
  totalRevenue: number;
};

export type MonthlyRequestPoint = {
  month: string;
  requests: number;
};

export type MonthlyRevenuePoint = {
  month: string;
  revenue: number;
};

export type CategoryWeightPoint = {
  category: string;
  weightKg: number;
};

export type WasteRecoveryPoint = {
  label: string;
  weightKg: number;
};

export type RequestStatusPoint = {
  status: string;
  count: number;
};

export type AreaCollectionPoint = {
  area: string;
  collections: number;
  weightKg: number;
};

export type AdminDashboardData = {
  summary: AdminDashboardSummary;
  monthlyCollectionRequests: MonthlyRequestPoint[];
  monthlyRevenue: MonthlyRevenuePoint[];
  wasteCategoryDistribution: CategoryWeightPoint[];
  recycledVsNonRecycled: WasteRecoveryPoint[];
  requestStatusDistribution: RequestStatusPoint[];
  areaCollectionStatistics: AreaCollectionPoint[];
};

// Demo data only. Replace this function with DB queries when the API is ready.
export function getAdminDashboardData(): AdminDashboardData {
  const monthlyCollectionRequests: MonthlyRequestPoint[] = [
    { month: "Jul", requests: 24 },
    { month: "Aug", requests: 31 },
    { month: "Sep", requests: 28 },
    { month: "Oct", requests: 36 },
    { month: "Nov", requests: 42 },
    { month: "Dec", requests: 39 },
  ];

  const monthlyRevenue: MonthlyRevenuePoint[] = [
    { month: "Jul", revenue: 42000 },
    { month: "Aug", revenue: 52500 },
    { month: "Sep", revenue: 48900 },
    { month: "Oct", revenue: 64800 },
    { month: "Nov", revenue: 71400 },
    { month: "Dec", revenue: 68400 },
  ];

  const requestStatusDistribution: RequestStatusPoint[] = [
    { status: "REQUESTED", count: 18 },
    { status: "APPROVED", count: 12 },
    { status: "SCHEDULED", count: 34 },
    { status: "COLLECTED", count: 26 },
    { status: "AWAITING_PAYMENT", count: 15 },
    { status: "PAID", count: 41 },
    { status: "COMPLETED", count: 54 },
  ];

  const wasteCategoryDistribution: CategoryWeightPoint[] = [
    { category: "Plastic", weightKg: 3420 },
    { category: "Paper", weightKg: 2860 },
    { category: "Glass", weightKg: 1980 },
    { category: "Metal", weightKg: 1740 },
    { category: "Organic", weightKg: 1480 },
    { category: "Electronics", weightKg: 1000 },
  ];

  const recycledVsNonRecycled: WasteRecoveryPoint[] = [
    { label: "Recycled", weightKg: 9360 },
    { label: "Non-Recycled", weightKg: 3120 },
  ];

  const areaCollectionStatistics: AreaCollectionPoint[] = [
    { area: "Dhaka North", collections: 48, weightKg: 2980 },
    { area: "Dhaka South", collections: 42, weightKg: 2620 },
    { area: "Mirpur", collections: 35, weightKg: 2180 },
    { area: "Uttara", collections: 30, weightKg: 1860 },
    { area: "Dhanmondi", collections: 28, weightKg: 1740 },
    { area: "Gulshan", collections: 17, weightKg: 1100 },
  ];
  
  return {
    summary: {
      totalCustomers: 128,
      totalOperators: 14,
      totalCollectionRequests: 200,
      pendingRequests: 45, // REQUESTED + APPROVED + AWAITING_PAYMENT
      scheduledPickups: 34, // SCHEDULED
      completedRequests: 54, // COMPLETED
      totalWasteCollectedKg: 12480,
      totalRecycledWasteKg: 9360,
      totalRevenue: 348000,
    },
    monthlyCollectionRequests,
    monthlyRevenue,
    wasteCategoryDistribution,
    recycledVsNonRecycled,
    requestStatusDistribution,
    areaCollectionStatistics,
  };
}
