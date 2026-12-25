export const RECYCLING_PROCESSING_STATUSES = [
  "PENDING",
  "PROCESSED",
] as const;

export function formatWeight(kg: number) {
  return Number(kg.toFixed(6)).toString();
}

export function getRecyclingProcessingKey(recordId: string, index: number) {
  return `${recordId}-${index}`;
}

export function parseOptionalWeight(value: string) {
  const trimmed = value.trim();
  if (trimmed === "") return null;

  const parsed = Number(trimmed);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export function clampRecyclableWeight(
  value: string,
  actualWeightKg: number,
) {
  if (value.trim() === "") return "";

  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) return "";
  if (parsed > actualWeightKg) return formatWeight(actualWeightKg);

  return value;
}

export function isRecyclableWeightInvalid(
  actualWeightKg: number,
  recyclableInput: string,
) {
  const recyclable = parseOptionalWeight(recyclableInput);
  return recyclable !== null && recyclable > actualWeightKg;
}

export function getNonRecyclableWeight(
  actualWeightKg: number,
  recyclableInput: string,
) {
  const recyclable = parseOptionalWeight(recyclableInput);
  if (recyclable === null) return null;

  return Math.max(0, actualWeightKg - recyclable);
}
