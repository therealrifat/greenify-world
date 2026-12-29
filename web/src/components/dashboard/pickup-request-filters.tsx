"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createQueryString } from "@/lib/search-params";

type StatusOption = {
  value: string;
  label: string;
};

type PickupRequestFiltersProps = {
  query?: string;
  status?: string;
  searchPlaceholder?: string;
  searchLabel?: string;
  statusLabel?: string;
  searchParamKey?: string;
  statusParamKey?: string;
  statusAllValue?: string;
  statusOptions: readonly StatusOption[];
};

export function PickupRequestFilters({
  query = "",
  status = "all",
  searchPlaceholder = "Search request number or name...",
  searchLabel = "Search",
  statusLabel = "Request status",
  searchParamKey = "search",
  statusParamKey = "request",
  statusAllValue = "all",
  statusOptions,
}: PickupRequestFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [searchValue, setSearchValue] = useState(query);
  const [previousQuery, setPreviousQuery] = useState(query);

  if (query !== previousQuery) {
    setPreviousQuery(query);
    setSearchValue(query);
  }

  useEffect(() => {
    const normalized = searchValue.trim();
    const current = searchParams.get(searchParamKey) ?? "";
    if (normalized === current) return;

    const timeout = window.setTimeout(() => {
      const queryString = createQueryString(searchParams, {
        [searchParamKey]: normalized || null,
        page: null,
      });
      router.replace(`${pathname}${queryString}`, { scroll: false });
    }, 300);

    return () => window.clearTimeout(timeout);
  }, [pathname, router, searchParams, searchParamKey, searchValue]);

  const handleStatusChange = (nextValue: string | null) => {
    const value = nextValue ?? statusAllValue;
    const queryString = createQueryString(searchParams, {
      [statusParamKey]: value === statusAllValue ? null : value,
      page: null,
    });
    router.replace(`${pathname}${queryString}`, { scroll: false });
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="space-y-1">
        <label
          htmlFor="request-search"
          className="text-xs font-medium text-muted-foreground"
        >
          {searchLabel}
        </label>
        <Input
          id="request-search"
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          placeholder={searchPlaceholder}
        />
      </div>

      <div className="space-y-1">
        <label className="text-xs font-medium text-muted-foreground">
          {statusLabel}
        </label>
        <Select value={status} onValueChange={handleStatusChange}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="All statuses" />
          </SelectTrigger>
          <SelectContent>
            {statusOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

