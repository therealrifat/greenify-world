import type { Category, CategoryStatus } from "@/lib/categories";

/** Category shape for public collection pages, tolerant of optional backend fields. */
export type CollectionCategory = Omit<Category, "status" | "pricePerKg"> & {
  status?: CategoryStatus;
  pricePerKg?: number | null;
  acceptedExamples?: string[];
};

export function formatCollectionRate(
  pricePerKg?: number | null,
): string | null {
  if (typeof pricePerKg !== "number" || !Number.isFinite(pricePerKg)) {
    return null;
  }

  return `৳ ${pricePerKg} / kg`;
}

export function categoryAnchorId(name: string) {
  return `category-${name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;
}
