import type { ServiceArea } from "@/lib/areas";
import type { Category } from "@/lib/categories";
import type { PickupInformation, PickupRequestPayload } from "@/type/customer";

export const PICKUP_TIME_SLOTS = [
  "08:00 AM - 10:00 AM",
  "10:00 AM - 12:00 PM",
  "12:00 PM - 02:00 PM",
  "02:00 PM - 04:00 PM",
  "04:00 PM - 06:00 PM",
] as const;

type Quantities = Record<string, string>;

export function getQuantity(quantities: Quantities, id: string) {
  const amount = Number(quantities[id] ?? "");
  return Number.isFinite(amount) && amount > 0 ? amount : 0;
}

export function getCategoryEstimate(
  category: Category,
  quantities: Quantities,
) {
  return getQuantity(quantities, category._id) * category.pricePerKg;
}

export function getEstimatedCollectionFee(
  categories: Category[],
  quantities: Quantities,
) {
  return categories.reduce(
    (sum, category) => sum + getCategoryEstimate(category, quantities),
    0,
  );
}

export function formatCurrency(amount: number) {
  // return `$${amount.toFixed(2)}`;
  return amount
}

export function getAreaName(areas: ServiceArea[], areaId: string) {
  return areas.find((area) => area._id === areaId)?.name ?? "—";
}



export function buildPickupRequestPayload(
  categories: Category[],
  quantities: Quantities,
  pickupInfo: PickupInformation,
  areas: ServiceArea[],
  customerId:string
): PickupRequestPayload {

  return {
    items: categories.map((category) => ({
      categoryId: category._id,
      name: category.name,
      quantityKg: getQuantity(quantities, category._id),
      actualWeightKg: null,
      unitPrice: category.pricePerKg,
      estimatedFee: getCategoryEstimate(category, quantities),
    })),
    createdAt: new Date().toISOString(),
    estimatedCollectionFee: getEstimatedCollectionFee(categories, quantities),
    payment: "UNPAID",
    request: "REQUESTED",
    customerId,
    assignedOperator: null,
    address: pickupInfo.address.trim(),
    areaId: pickupInfo.areaId,
    areaName: getAreaName(areas, pickupInfo.areaId),
    pickupDate: pickupInfo.pickupDate,
    timeSlot: pickupInfo.timeSlot,
    instructions: pickupInfo.instructions.trim(),
  };
}
