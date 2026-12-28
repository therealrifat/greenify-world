export type OperatorDashboardSummary = {
  totalAssignedRequests: number;
  newAssignedRequests: number;
  scheduledPickups: number;
  collectedRequests: number;
  completedRequests: number;
};

export type CollectionStatisticPoint = {
  status: string;
  count: number;
};

export type OperatorCategoryWeightPoint = {
  category: string;
  weightKg: number;
};

export type MonthlyCollectedWeightPoint = {
  month: string;
  weightKg: number;
};

export type OperatorDashboardData = {
  summary: OperatorDashboardSummary;
  collectionStatistics: CollectionStatisticPoint[];
  wasteCategoryDistribution: OperatorCategoryWeightPoint[];
  monthlyCollectedWeight: MonthlyCollectedWeightPoint[];
};

// Demo data only. Replace this function with MongoDB queries later.
export function getOperatorDashboardData(): OperatorDashboardData {
  const collectionStatistics: CollectionStatisticPoint[] = [
    { status: "New", count: 8 },
    { status: "Scheduled", count: 14 },
    { status: "Collected", count: 12 },
    { status: "Completed", count: 8 },
  ];

  const wasteCategoryDistribution: OperatorCategoryWeightPoint[] = [
    { category: "Plastic", weightKg: 420 },
    { category: "Paper", weightKg: 310 },
    { category: "Glass", weightKg: 250 },
    { category: "Metal", weightKg: 200 },
    { category: "Organic", weightKg: 170 },
    { category: "Electronics", weightKg: 90 },
  ];

  const monthlyCollectedWeight: MonthlyCollectedWeightPoint[] = [
    { month: "Jul", weightKg: 180 },
    { month: "Aug", weightKg: 220 },
    { month: "Sep", weightKg: 205 },
    { month: "Oct", weightKg: 260 },
    { month: "Nov", weightKg: 295 },
    { month: "Dec", weightKg: 280 },
  ];

  const countByStatus = (status: string) =>
    collectionStatistics.find((item) => item.status === status)?.count ?? 0;

  return {
    summary: {
      totalAssignedRequests: collectionStatistics.reduce(
        (sum, item) => sum + item.count,
        0,
      ),
      newAssignedRequests: countByStatus("New"),
      scheduledPickups: countByStatus("Scheduled"),
      collectedRequests: countByStatus("Collected"),
      completedRequests: countByStatus("Completed"),
    },
    collectionStatistics,
    wasteCategoryDistribution,
    monthlyCollectedWeight,
  };
}
