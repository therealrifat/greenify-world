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
  monthlyCollectionRequest: MonthlyRequestPoint[];
  monthlyRevenue: MonthlyRevenuePoint[];
  wasteCategoryDistribution: CategoryWeightPoint[];
  recycledVsNonRecycled: WasteRecoveryPoint[];
  requestStatusDistribution: RequestStatusPoint[];
  areaCollectionStatistics: AreaCollectionPoint[];
};
