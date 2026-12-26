export type DashboardRequest = {
  _id: string;
  createdAt: string;
  pickupDate: string;
  request: string;
  payment: string;
  estimatedCollectionFee: number;
  finalCollectionFee: number | null;
  actualCollectedWeightKg: number | null;
  items: { name: string }[];
};

export const DEMO_CUSTOMER_DASHBOARD_REQUESTS: DashboardRequest[] = [
  {
    _id: "674a1b2c3d4e5f0012a10001",
    createdAt: "2026-12-20T09:15:00.000Z",
    pickupDate: "2026-12-22",
    request: "REQUESTED",
    payment: "UNPAID",
    estimatedCollectionFee: 320,
    finalCollectionFee: null,
    actualCollectedWeightKg: null,
    items: [{ name: "Plastic" }, { name: "Paper" }],
  },
  {
    _id: "674a1b2c3d4e5f0012a10002",
    createdAt: "2026-12-18T11:30:00.000Z",
    pickupDate: "2026-12-21",
    request: "SCHEDULED",
    payment: "UNPAID",
    estimatedCollectionFee: 450,
    finalCollectionFee: null,
    actualCollectedWeightKg: null,
    items: [{ name: "Glass" }, { name: "Metal" }],
  },
  {
    _id: "674a1b2c3d4e5f0012a10003",
    createdAt: "2026-12-15T08:00:00.000Z",
    pickupDate: "2026-12-16",
    request: "AWAITING_PAYMENT",
    payment: "UNPAID",
    estimatedCollectionFee: 280,
    finalCollectionFee: 300,
    actualCollectedWeightKg: 18.5,
    items: [{ name: "Paper" }],
  },
  {
    _id: "674a1b2c3d4e5f0012a10004",
    createdAt: "2026-12-10T14:45:00.000Z",
    pickupDate: "2026-12-12",
    request: "COMPLETED",
    payment: "PAID",
    estimatedCollectionFee: 520,
    finalCollectionFee: 560,
    actualCollectedWeightKg: 32,
    items: [{ name: "Plastic" }, { name: "Metal" }],
  },
  {
    _id: "674a1b2c3d4e5f0012a10005",
    createdAt: "2026-12-05T10:20:00.000Z",
    pickupDate: "2026-12-07",
    request: "COMPLETED",
    payment: "PAID",
    estimatedCollectionFee: 390,
    finalCollectionFee: 390,
    actualCollectedWeightKg: 24.75,
    items: [{ name: "Organic" }, { name: "Paper" }],
  },
  {
    _id: "674a1b2c3d4e5f0012a10006",
    createdAt: "2026-12-02T07:50:00.000Z",
    pickupDate: "2026-12-04",
    request: "APPROVED",
    payment: "UNPAID",
    estimatedCollectionFee: 210,
    finalCollectionFee: null,
    actualCollectedWeightKg: null,
    items: [{ name: "Plastic" }],
  },
];
