export type SearchParamValue = string | string[] | undefined;
export type SearchParamRecord = Record<string, SearchParamValue>;

type SearchParamsLike = {
  toString(): string;
};

export function getSearchParamValue(
  value: SearchParamValue,
): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

export function buildSearchParams(
  current: SearchParamsLike | SearchParamRecord,
  updates: Record<string, string | null | undefined>,
) {
  const params =
    typeof (current as SearchParamsLike).toString === "function" &&
    current instanceof URLSearchParams
      ? new URLSearchParams(current.toString())
      : new URLSearchParams(
          typeof (current as SearchParamsLike).toString === "function" &&
            !isSearchParamRecord(current)
            ? current.toString()
            : undefined,
        );

  if (isSearchParamRecord(current)) {
    for (const [key, value] of Object.entries(current)) {
      const normalized = getSearchParamValue(value);
      if (normalized) params.set(key, normalized);
    }
  }

  for (const [key, value] of Object.entries(updates)) {
    const normalized = value?.trim();
    if (!normalized) {
      params.delete(key);
      continue;
    }
    params.set(key, normalized);
  }

  return params;
}

function isSearchParamRecord(
  value: SearchParamsLike | SearchParamRecord,
): value is SearchParamRecord {
  if (value instanceof URLSearchParams) return false;
  // ReadonlyURLSearchParams / URLSearchParams-like objects expose iterable methods.
  const maybeIterable = value as unknown as { entries?: unknown; forEach?: unknown };
  return typeof maybeIterable.entries !== "function" && typeof maybeIterable.forEach !== "function";
}

export function createQueryString(
  current: SearchParamsLike | SearchParamRecord,
  updates: Record<string, string | null | undefined>,
) {
  const params = buildSearchParams(current, updates);
  const query = params.toString();
  return query ? `?${query}` : "";
}

