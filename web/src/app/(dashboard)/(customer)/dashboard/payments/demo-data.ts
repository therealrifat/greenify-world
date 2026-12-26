export type CustomerPaymentRecord = {
  _id: string;
  requestId: string;
  transactionId: string;
  paymentAmount: number;
  paymentMethod: string;
  paymentDate: string;
  paymentStatus: "PAID" | "PENDING" | "FAILED";
};

export const DEMO_CUSTOMER_PAYMENTS: CustomerPaymentRecord[] = [
  {
    _id: "pay_1001",
    requestId: "674a1b2c3d4e5f0012a10005",
    transactionId: "TXN-20261207-8F3A21",
    paymentAmount: 390,
    paymentMethod: "bKash",
    paymentDate: "2026-12-07T10:35:00.000Z",
    paymentStatus: "PAID",
  },
  {
    _id: "pay_1002",
    requestId: "674a1b2c3d4e5f0012a10004",
    transactionId: "TXN-20261212-4C9D77",
    paymentAmount: 560,
    paymentMethod: "Nagad",
    paymentDate: "2026-12-12T16:10:00.000Z",
    paymentStatus: "PAID",
  },
  {
    _id: "pay_1003",
    requestId: "674a1b2c3d4e5f0012a10003",
    transactionId: "TXN-20261216-1B7E09",
    paymentAmount: 300,
    paymentMethod: "Card",
    paymentDate: "2026-12-16T09:05:00.000Z",
    paymentStatus: "PENDING",
  },
];
