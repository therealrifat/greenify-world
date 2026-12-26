"use client";

import { useEffect, useRef, useState, type FocusEvent } from "react";
import { ChevronLeft, ChevronRight, Recycle } from "lucide-react";
import { cn } from "cn";

import { WasteCategoryCarouselCard } from "@/components/home/waste-category-carousel-card";
import { WasteCategoryDetailsDialog } from "@/components/home/waste-category-details-dialog";
import { Button } from "@/components/ui/button";
import type { Category } from "@/lib/categories";

const GAP_PX = 20;

type WasteCategoryCarouselProps = {
  categories: Category[];
  eyebrow?: string;
  title?: string;
  description?: string;
  autoPlayIntervalMs?: number;
  className?: string;
};

function getVisibleCount(width: number) {
  if (width < 640) return 1;
  if (width < 1024) return 2;
  return 4;
}

export function WasteCategoryCarousel({
  categories,
  eyebrow = "What we collect",
  title = "Waste categories we recycle",
  description = "Explore the materials we accept and learn how each category is collected and priced.",
  autoPlayIntervalMs = 4000,
  className,
}: WasteCategoryCarouselProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [viewportWidth, setViewportWidth] = useState(1200);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const count = categories.length;
  const visibleCount = getVisibleCount(viewportWidth);
  const maxIndex = Math.max(0, count - visibleCount);
  const safeIndex = Math.min(activeIndex, maxIndex);
  const cardWidth =
    viewportWidth > 0
      ? Math.floor((viewportWidth - (visibleCount - 1) * GAP_PX) / visibleCount)
      : 0;
  const step = cardWidth + GAP_PX;

  useEffect(() => {
    const element = viewportRef.current;
    if (!element) return;

    const updateWidth = () => {
      if (element.clientWidth > 0) setViewportWidth(element.clientWidth);
    };
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (maxIndex <= 0 || isPaused || selectedCategory !== null) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((previous) =>
        Math.min(previous, maxIndex) >= maxIndex ? 0 : Math.min(previous, maxIndex) + 1,
      );
    }, autoPlayIntervalMs);

    return () => window.clearTimeout(timer);
  }, [maxIndex, safeIndex, isPaused, selectedCategory, autoPlayIntervalMs]);

  const goTo = (index: number) => {
    if (maxIndex <= 0) return;
    setActiveIndex(Math.max(0, Math.min(index, maxIndex)));
  };

  const handleBlurCapture = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsPaused(false);
    }
  };

  return (
    <section
      id="categories"
      className={cn(
        "mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8",
        className,
      )}
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl space-y-3">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-primary uppercase">
            <Recycle className="size-4" />
            {eyebrow}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h2>
          <p className="text-base leading-7 text-muted-foreground">
            {description}
          </p>
        </div>

        {maxIndex > 0 ? (
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon-lg"
              aria-label="Previous categories"
              onClick={() => goTo(safeIndex === 0 ? maxIndex : safeIndex - 1)}
            >
              <ChevronLeft />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon-lg"
              aria-label="Next categories"
              onClick={() => goTo(safeIndex >= maxIndex ? 0 : safeIndex + 1)}
            >
              <ChevronRight />
            </Button>
          </div>
        ) : null}
      </div>

      {count > 0 ? (
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Waste categories"
          className="mt-10"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={handleBlurCapture}
        >
          <div ref={viewportRef} className="overflow-hidden py-3">
            <div
              className="flex flex-nowrap items-stretch transition-transform duration-500 ease-out"
              style={{
                gap: `${GAP_PX}px`,
                transform: `translateX(-${safeIndex * step}px)`,
              }}
            >
              {categories.map((category) => (
                <div
                  key={category._id}
                  className="min-w-0 shrink-0"
                  style={cardWidth > 0 ? { width: `${cardWidth}px` } : undefined}
                >
                  <WasteCategoryCarouselCard
                    category={category}
                    onLearnMore={setSelectedCategory}
                  />
                </div>
              ))}
            </div>
          </div>

          {maxIndex > 0 ? (
            <div className="relative z-10 mt-8 flex items-center justify-center gap-2">
              {Array.from({ length: maxIndex + 1 }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Show category group ${index + 1}`}
                  aria-current={index === safeIndex ? "true" : undefined}
                  className={cn(
                    "h-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    index === safeIndex
                      ? "w-8 bg-primary"
                      : "w-2.5 bg-muted-foreground/30 hover:bg-muted-foreground/50",
                  )}
                />
              ))}
            </div>
          ) : null}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed bg-muted/30 p-10 text-center">
          <p className="text-sm font-medium text-muted-foreground">
            No active waste categories available right now.
          </p>
        </div>
      )}

      <WasteCategoryDetailsDialog
        category={selectedCategory}
        onOpenChange={(open) => {
          if (!open) setSelectedCategory(null);
        }}
      />
    </section>
  );
}
