"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import Link from "@/components/language/link";
import { AppImage } from "@/components/ui/app-image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CollectionCardData {
  id: string;
  name: string;
  image: string;
  href: string;
  alt: string;
}

export const JEWELRY_COLLECTIONS: CollectionCardData[] = [
  {
    id: "solis",
    name: "Solis",
    image: "/images/collections/collection-solis-v2.jpg",
    href: "/collections/daily-wear-office-elegance",
    alt: "Solis Collection - Everyday essentials starting from ₹10,000",
  },
  {
    id: "blue-botanical",
    name: "Royal Botanical",
    image: "/images/collections/collection-blue-v2.jpg",
    href: "/collections/certified-solitaire-diamonds",
    alt: "Royal Botanical Diamond Collection",
  },
  {
    id: "cosmos",
    name: "Cosmos",
    image: "/images/collections/collection-cosmos-v2.jpg",
    href: "/collections/amoli-collection",
    alt: "Cosmos Collection - Written in the stars",
  },
  {
    id: "terra",
    name: "Terra",
    image: "/images/collections/collection-terra-v2.jpg",
    href: "/collections/temple-heritage-antique-gold",
    alt: "Collections TERRA - Expression of Brilliance",
  },
  {
    id: "emerald-bridal",
    name: "Royal Romance",
    image: "/images/collections/collection-emerald-v2.jpg",
    href: "/collections/royal-bridal-symphony",
    alt: "Royal Romance Emerald and Diamond Collection",
  },
];

interface JewelryCollectionsCarouselProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export function JewelryCollectionsCarousel({
  title = "Our Collections",
  subtitle = "Discover Diamonds that become part of your precious moments.",
  className,
}: JewelryCollectionsCarouselProps) {
  // Cosmos (index 2) is the initial central featured card
  const [activeIndex, setActiveIndex] = useState(2);
  const containerRef = useRef<HTMLDivElement>(null);
  const total = JEWELRY_COLLECTIONS.length;

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goToSlide = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("keydown", handleKeyDown);
      return () => container.removeEventListener("keydown", handleKeyDown);
    }
  }, [prevSlide, nextSlide]);

  // Touch navigation for mobile devices
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diffX = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diffX) > 40) {
      if (diffX > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  return (
    <section
      className={cn(
        "relative w-full bg-white overflow-hidden select-none pt-6 sm:pt-[39px] xl:pt-[48px] 2xl:pt-[56px] pb-6 sm:pb-[30px] xl:pb-[38px] 2xl:pb-[46px]",
        className
      )}
      ref={containerRef}
      tabIndex={0}
      aria-label="Our Collections Carousel"
    >
      {/* 1. Centred Editorial Heading & Subtitle */}
      <div className="text-center px-4 mb-4 sm:mb-[16px] xl:mb-[22px] 2xl:mb-[26px]">
        {/* Decorative Gold Diamond Ornament */}
        <div className="flex items-center justify-center gap-2.5 sm:gap-3.5 mb-2 sm:mb-2.5">
          <span className="w-6 sm:w-10 h-[1px] bg-[#C5A059]/40" aria-hidden="true" />
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            className="text-[#C5A059]"
            aria-hidden="true"
          >
            <path
              d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
              fill="currentColor"
            />
          </svg>
          <span className="w-6 sm:w-10 h-[1px] bg-[#C5A059]/40" aria-hidden="true" />
        </div>
        <h2
          className="text-[19px] sm:text-[21px] xl:text-[25px] 2xl:text-[28px] font-normal text-[#241D1A] leading-tight tracking-[0.01em]"
          style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
        >
          {title}
        </h2>
        {subtitle ? (
          <p className="font-sans text-[11.5px] sm:text-[12px] xl:text-[13.5px] 2xl:text-[15px] text-[#292524] font-normal mt-[6px] sm:mt-[8px] tracking-normal">
            {subtitle}
          </p>
        ) : null}
      </div>

      {/* 2. Overlapping Card Composition Container */}
      {/* Desktop & Tablet view (768px+): Exact overlapping 5-card layered geometry with graceful proportional scaling */}
      <div className="hidden md:block relative w-full h-[220px] lg:h-[265px] xl:h-[294px] 2xl:h-[352px] overflow-visible">
        <div className="relative mx-auto w-[1070px] h-[294px] origin-top scale-[0.72] lg:scale-[0.88] xl:scale-100 2xl:scale-[1.18] transition-transform duration-300">
          {JEWELRY_COLLECTIONS.map((card, idx) => {
            // diff: 0 = center, 1 = inner-right, 2 = outer-right, 3 = outer-left, 4 = inner-left
            const diff = (idx - activeIndex + total) % total;

            let cardStyle: React.CSSProperties = {};
            let cardClasses = "";

            if (diff === 0) {
              // Central Featured Card: 526 x 294 px
              cardStyle = {
                width: 526,
                height: 294,
                left: "calc(50% - 263px)",
                top: 0,
                zIndex: 5,
              };
              cardClasses = "cursor-default rounded-[16px]";
            } else if (diff === 1) {
              // Inner-Right Card: 416 x 259 px
              cardStyle = {
                width: 416,
                height: 259,
                left: "calc(50% - 19px)",
                top: 17,
                zIndex: 4,
              };
              cardClasses = "cursor-pointer rounded-[14px]";
            } else if (diff === 2) {
              // Outer-Right Card: 416 x 224 px
              cardStyle = {
                width: 416,
                height: 224,
                left: "calc(50% + 118px)",
                top: 34,
                zIndex: 3,
              };
              cardClasses = "cursor-pointer rounded-[14px]";
            } else if (diff === 3) {
              // Outer-Left Card: 416 x 224 px
              cardStyle = {
                width: 416,
                height: 224,
                left: "calc(50% - 534px)",
                top: 34,
                zIndex: 3,
              };
              cardClasses = "cursor-pointer rounded-[14px]";
            } else if (diff === 4) {
              // Inner-Left Card: 416 x 259 px
              cardStyle = {
                width: 416,
                height: 259,
                left: "calc(50% - 397px)",
                top: 17,
                zIndex: 4,
              };
              cardClasses = "cursor-pointer rounded-[14px]";
            }

            const isCenter = diff === 0;

            return (
              <div
                key={card.id}
                onClick={() => !isCenter && goToSlide(idx)}
                style={cardStyle}
                className={cn(
                  "absolute overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.25,1,0.5,1)] select-none",
                  cardClasses
                )}
                role="group"
                aria-roledescription="slide"
                aria-label={`${card.name} collection`}
              >
                <div className="relative w-full h-full">
                  <AppImage
                    src={card.image}
                    alt={card.alt}
                    fill
                    priority={isCenter}
                    className="object-cover"
                    sizes={isCenter ? "526px" : "416px"}
                  />
                  {isCenter && (
                    <Link
                      href={card.href}
                      className="absolute inset-0 z-10 block focus:outline-none"
                      aria-label={`View ${card.name} collection`}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile View (<768px): Prominent central slide with swipe support */}
      <div
        className="block md:hidden relative w-full px-4 overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative mx-auto w-full max-w-[440px] aspect-[16/9] rounded-[16px] overflow-hidden">
          <Link
            href={JEWELRY_COLLECTIONS[activeIndex].href}
            className="relative w-full h-full block focus:outline-none"
          >
            <AppImage
              src={JEWELRY_COLLECTIONS[activeIndex].image}
              alt={JEWELRY_COLLECTIONS[activeIndex].alt}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 90vw, 440px"
            />
          </Link>
        </div>
      </div>

      {/* 3. Carousel Pagination & Arrow Controls: centered around 423px */}
      <div className="mt-4 sm:mt-[31px] flex items-center justify-center gap-3">
        {/* Previous Button */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous collection"
          className="p-1 text-black/80 hover:text-black transition-colors focus:outline-none cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5 stroke-[1.8]" />
        </button>

        {/* 5 Compact Gold Pagination Dots */}
        <div className="flex items-center gap-[9px]">
          {JEWELRY_COLLECTIONS.map((c, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => goToSlide(i)}
                aria-label={`Go to slide ${i + 1} - ${c.name}`}
                aria-current={isActive ? "true" : undefined}
                className="p-0 border-0 bg-transparent focus:outline-none cursor-pointer flex items-center justify-center"
              >
                <span
                  className={cn(
                    "block transition-all duration-300 rounded-full",
                    isActive
                      ? "w-[6.5px] h-[6.5px] bg-[#B8860B]"
                      : "w-[5px] h-[5px] bg-[#D4AF37] opacity-65 hover:opacity-100"
                  )}
                />
              </button>
            );
          })}
        </div>

        {/* Next Button */}
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next collection"
          className="p-1 text-black/80 hover:text-black transition-colors focus:outline-none cursor-pointer"
        >
          <ChevronRight className="w-3.5 h-3.5 stroke-[1.8]" />
        </button>
      </div>
    </section>
  );
}
