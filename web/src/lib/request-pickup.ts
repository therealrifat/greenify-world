import type { ServiceArea } from "@/lib/areas";
import type { Category } from "@/lib/categories";

type Quantities = Record<string, string>;

export type PickupInformation = {
  address: string;
  areaId: string;
  pickupDate: string;
  timeSlot: string;
  instructions: string;
};

export type PickupItemPayload = {
  categoryId: string;
  name: string;
  quantityKg: number;
  unitPrice: number;
  estimatedFee: number;
};

export type PickupRequestPayload = {
  items: PickupItemPayload[];
  estimatedCollectionFee: number;
  payment: string;
  customerId: string;
  request: string;
  pickup: {
    address: string;
    areaId: string;
    areaName: string;
    pickupDate: string;
    timeSlot: string;
    instructions: string;
  };
};

export function getQuantity(quantities: Quantities, id: string) {
  const amount = Number(quantities[id] ?? "");
  return Number.isFinite(amount) && amount > 0 ? amount : 0;
}

export function getCategoryEstimate(category: Category, quantities: Quantities) {
  return getQuantity(quantities, category.id) * category.pricePerKg;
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
  return `$${amount.toFixed(2)}`;
}

export function getAreaName(areas: ServiceArea[], areaId: string) {
  return areas.find((area) => area.id === areaId)?.name ?? "—";
}

export function buildPickupRequestPayload(
  categories: Category[],
  quantities: Quantities,
  pickupInfo: PickupInformation,
  areas: ServiceArea[],
  customerId: string,
): PickupRequestPayload {
  return {
    items: categories.map((category) => ({
      categoryId: category.id,
      name: category.name,
      quantityKg: getQuantity(quantities, category.id),
      unitPrice: category.pricePerKg,
      estimatedFee: getCategoryEstimate(category, quantities),
    })),
    estimatedCollectionFee: getEstimatedCollectionFee(categories, quantities),
    payment: "UNPAID",
    request: "REQUESTED",
    customerId,
    pickup: {
      address: pickupInfo.address.trim(),
      areaId: pickupInfo.areaId,
      areaName: getAreaName(areas, pickupInfo.areaId),
      pickupDate: pickupInfo.pickupDate,
      timeSlot: pickupInfo.timeSlot,
      instructions: pickupInfo.instructions.trim(),
    },
  };
}
