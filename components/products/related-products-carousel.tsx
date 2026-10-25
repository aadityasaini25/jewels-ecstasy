"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { ElectronicsSectionHeading } from "@/components/store/sections/themes/electronics-section-heading";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { JoyalukkasProductCard } from "@/components/products/joyalukkas-product-card";
import { type ModernProduct } from "@/components/products/modern-product-card";
import { type Locale } from "@/config/i18n.config";
import { useTranslations } from "next-intl";

interface RelatedProductsCarouselProps {
  products: ModernProduct[];
  locale: Locale;
  title: string;
  /**
   * Header treatment only — the cards, the scroller and every behaviour
   * below are identical. "electronics" is the design the Electronics
   * template's `product-related` variant asks for: a centred two-tone
   * heading with the scroll controls on a hairline rule beneath it.
   */
  appearance?: "classic" | "electronics";
  /**
   * Section-level ad disclosure for a mixed rail. Optional: only a rail that
   * actually contains a paid card may claim to.
   */
  subtitle?: string;
}

// Show controls as soon as there is another related product to reveal.
const SCROLL_THRESHOLD = 1;

export function RelatedProductsCarousel({
  products,
  subtitle,
  locale,
  title,
  appearance = "classic",
}: RelatedProductsCarouselProps) {
  const t = useTranslations();
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const showArrows = products.length > SCROLL_THRESHOLD;

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const left = el.scrollLeft;
    const max = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(left > 1);
    setCanScrollRight(left < max - 1);
  }, []);

  const scrollByAmount = useCallback((direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const firstItem = el.firstElementChild as HTMLElement | null;
    const gap = Number.parseFloat(window.getComputedStyle(el).columnGap || "0");
    const step = firstItem
      ? firstItem.getBoundingClientRect().width + gap
      : Math.floor(el.clientWidth * 0.7);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    updateScrollState();
    const onScroll = () => updateScrollState();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  if (!products.length) return null;

  // Drawn once and placed differently per appearance, so the two headers
  // can never drift apart on disabled state or labels.
  const arrows = showArrows ? (
    <div className="flex items-center gap-1.5 sm:gap-2">
      <Button
        type="button"
        variant="outline"
        size="icon"
        className="h-7 w-7 rounded-full sm:h-8 sm:w-8 border-gray-200 text-gray-600 hover:text-black hover:border-gray-400"
        onClick={() => scrollByAmount(-1)}
        disabled={!canScrollLeft}
        aria-label={t("home.scrollLeft")}
      >
        <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4 rtl:rotate-180" />
      </Button>
      <Button
        type="button"
        variant="outline"
        size="icon"
        className="h-7 w-7 rounded-full sm:h-8 sm:w-8 border-gray-200 text-gray-600 hover:text-black hover:border-gray-400"
        onClick={() => scrollByAmount(1)}
        disabled={!canScrollRight}
        aria-label={t("home.scrollRight")}
      >
        <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 rtl:rotate-180" />
      </Button>
    </div>
  ) : null;

  return (
    <div>
      {appearance === "electronics" ? (
        <div className="mb-6 sm:mb-8">
          <ElectronicsSectionHeading title={title} />
          {subtitle ? (
            <p className="mt-1 text-center text-xs text-muted-foreground">
              {subtitle}
            </p>
          ) : null}
          {/* The rule runs full width whether or not the arrows are there,
              so a short shelf and a long one share the same silhouette. */}
          <div className="mt-4 flex min-h-9 items-center justify-end border-b border-border pb-2">
            {arrows}
          </div>
        </div>
      ) : (
        <div className="mb-6 sm:mb-8 flex items-center justify-between relative">
          <div className="w-full text-center">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#111111] font-normal tracking-tight">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 text-xs text-neutral-500">{subtitle}</p>
            )}
          </div>
          {arrows && (
            <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden sm:block">
              {arrows}
            </div>
          )}
        </div>
      )}

      {/* Column-flow keeps the responsive card widths while preserving the
          horizontal scroller without an extra wrapper around each card.
          On mobile, 2 cards side-by-side matching Joyalukkas reference layout. */}
      <div
        ref={scrollerRef}
        className="grid max-w-full auto-cols-[calc(50%-6px)] sm:auto-cols-[calc((100%_-_1.25rem)/3)] lg:auto-cols-[calc((100%_-_1.25rem_*_3)/4)] grid-flow-col gap-x-2.5 sm:gap-x-5 overflow-x-auto overflow-y-hidden pb-2 scroll-smooth snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((product) => (
          <JoyalukkasProductCard
            key={product._id}
            product={product}
            locale={locale}
            className="min-w-0 snap-start"
          />
        ))}
      </div>
    </div>
  );
}
