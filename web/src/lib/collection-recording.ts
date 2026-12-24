import type { PickupItemPayload } from "@/type/customer";

export function getCollectionRowKey(categoryId: string, index: number) {
  return `${categoryId}-${index}`;
}

export function getFinalCollectionFee(
  items: PickupItemPayload[],
  actualWeights: Record<string, string>,
) {
  return items.reduce((total, item, index) => {
    const rawValue =
      actualWeights[getCollectionRowKey(item.categoryId, index)] ?? "";
    const actualWeightKg = Number(rawValue);

    if (rawValue.trim() === "" || !Number.isFinite(actualWeightKg) || actualWeightKg < 0) {
      return total;
    }

    return total + actualWeightKg * item.unitPrice;
  }, 0);
}
