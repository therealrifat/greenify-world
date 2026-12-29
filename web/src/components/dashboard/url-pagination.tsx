"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { createQueryString } from "@/lib/search-params";

type UrlPaginationProps = {
  page: number;
  totalPages: number;
  paramKey?: string;
  className?: string;
};

function getVisiblePages(page: number, totalPages: number) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages: Array<number | "ellipsis"> = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);

  if (start > 2) pages.push("ellipsis");
  for (let value = start; value <= end; value += 1) pages.push(value);
  if (end < totalPages - 1) pages.push("ellipsis");
  pages.push(totalPages);

  return pages;
}

export function UrlPagination({
  page,
  totalPages,
  paramKey = "page",
  className,
}: UrlPaginationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPages <= 1) return null;

  const safePage = Math.min(Math.max(1, page), totalPages);

  const hrefForPage = (nextPage: number) => {
    const clampedPage = Math.min(Math.max(1, nextPage), totalPages);
    const queryString = createQueryString(searchParams, {
      [paramKey]: clampedPage > 1 ? String(clampedPage) : null,
    });
    return `${pathname}${queryString}` || pathname;
  };

  const navigate = (nextPage: number) => {
    router.replace(hrefForPage(nextPage), { scroll: false });
  };

  const pages = getVisiblePages(safePage, totalPages);

  return (
    <Pagination className={className}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={hrefForPage(safePage - 1)}
            onClick={(event) => {
              event.preventDefault();
              if (safePage > 1) navigate(safePage - 1);
            }}
            aria-disabled={safePage <= 1}
            className={safePage <= 1 ? "pointer-events-none opacity-50" : undefined}
          />
        </PaginationItem>

        {pages.map((item, index) => (
          <PaginationItem key={item === "ellipsis" ? `ellipsis-${index}` : item}>
            {item === "ellipsis" ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink
                href={hrefForPage(item)}
                isActive={item === safePage}
                onClick={(event) => {
                  event.preventDefault();
                  navigate(item);
                }}
              >
                {item}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}

        <PaginationItem>
          <PaginationNext
            href={hrefForPage(safePage + 1)}
            onClick={(event) => {
              event.preventDefault();
              if (safePage < totalPages) navigate(safePage + 1);
            }}
            aria-disabled={safePage >= totalPages}
            className={
              safePage >= totalPages ? "pointer-events-none opacity-50" : undefined
            }
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
