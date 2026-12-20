import type { PickupItemPayload } from "@/lib/request-pickup";

export type PickupRequestRecord = {
  id: string;
  requestNumber: string;
  requestDate: string;
  items: PickupItemPayload[];
  estimatedCollectionFee: number;
  payment: string;
  customerId: string;
  request: string;
  address: string;
  areaId: string;
  areaName: string;
  pickupDate: string;
  timeSlot: string;
  instructions: string;
};

// Demo data for now; replace with DB-fetched pickup requests later.
export const DEMO_PICKUP_REQUESTS: PickupRequestRecord[] = [
  {
    id: "req-1001",
    requestNumber: "GW-1001",
    requestDate: "2026-12-18",
    items: [
      {
        categoryId: "plastic",
        name: "Plastic",
        quantityKg: 5,
        unitPrice: 18,
        estimatedFee: 90,
      },
      {
        categoryId: "paper-cardboard",
        name: "Paper & cardboard",
        quantityKg: 3,
        unitPrice: 12,
        estimatedFee: 36,
      },
    ],
    estimatedCollectionFee: 126,
    payment: "UNPAID",
    customerId: "demo-customer-1",
    request: "REQUESTED",
    address: "House 12, Road 5, Block B",
    areaId: "mirpur",
    areaName: "Mirpur",
    pickupDate: "2026-12-22",
    timeSlot: "10:00 AM - 12:00 PM",
    instructions: "Call before arriving.",
  },
  {
    id: "req-1002",
    requestNumber: "GW-1002",
    requestDate: "2026-12-15",
    items: [
      {
        categoryId: "glass",
        name: "Glass",
        quantityKg: 8,
        unitPrice: 8,
        estimatedFee: 64,
      },
      {
        categoryId: "metal",
        name: "Metal",
        quantityKg: 2,
        unitPrice: 24,
        estimatedFee: 48,
      },
      {
        categoryId: "metal",
        name: "Metal",
        quantityKg: 2,
        unitPrice: 24,
        estimatedFee: 48,
      },
      {
        categoryId: "metal",
        name: "Metal",
        quantityKg: 2,
        unitPrice: 24,
        estimatedFee: 48,
      },
      {
        categoryId: "metal",
        name: "Metal",
        quantityKg: 2,
        unitPrice: 24,
        estimatedFee: 48,
      },
    ],
    estimatedCollectionFee: 100012,
    payment: "PAID",
    customerId: "demo-customer-1",
    request: "COMPLETED",
    address: "Flat 4A, Lake View Tower",
    areaId: "dhanmondi",
    areaName: "Dhanmondi",
    pickupDate: "2026-12-16",
    timeSlot: "02:00 PM - 04:00 PM",
    instructions: "",
  },
  {
    id: "req-1003",
    requestNumber: "GW-1003",
    requestDate: "2026-12-19",
    items: [
      {
        categoryId: "electronics",
        name: "Electronics",
        quantityKg: 1.5,
        unitPrice: 36,
        estimatedFee: 54,
      },
    ],
    estimatedCollectionFee: 54,
    payment: "UNPAID",
    customerId: "demo-customer-1",
    request: "ASSIGNED",
    address: "Office 210, Green Plaza",
    areaId: "uttara",
    areaName: "Uttara",
    pickupDate: "2026-12-21",
    timeSlot: "08:00 AM - 10:00 AM",
    instructions: "Reception will hand over the items.",
  },
  {
    id: "req-1004",
    requestNumber: "GW-1004",
    requestDate: "2026-12-10",
    items: [
      {
        categoryId: "organic",
        name: "Organic",
        quantityKg: 10,
        unitPrice: 6,
        estimatedFee: 60,
      },
    ],
    estimatedCollectionFee: 60,
    payment: "UNPAID",
    customerId: "demo-customer-1",
    request: "CANCELLED",
    address: "House 88, Sector 7",
    areaId: "gulshan",
    areaName: "Gulshan",
    pickupDate: "2026-12-12",
    timeSlot: "04:00 PM - 06:00 PM",
    instructions: "",
  },
];
