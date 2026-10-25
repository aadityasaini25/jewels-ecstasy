"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "@/components/language/link";
import { AppImage } from "@/components/ui/app-image";
import { JewelryWishlistHeart } from "./jewelry-wishlist-heart";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LovedProductItem {
  id: string;
  name: string;
  slug: string;
  price: number;
  priceFormatted: string;
  category: "rings" | "necklaces" | "earrings" | "bracelets" | "pendants";
  image: string;
  offer: string;
}

export const MOST_LOVED_PRODUCTS: LovedProductItem[] = [
  // 1. Rings (Demo Products)
  {
    id: "loved-prod-floral-ring",
    name: "Loved Floral 18KT Yellow Gold Diamond Ring",
    slug: "loved-floral-gold-diamond-ring-v2",
    price: 38450,
    priceFormatted: "₹38,450",
    category: "rings",
    image: "/images/products/loved-floral-gold-diamond-ring-v2.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "loved-prod-cluster-ring",
    name: "Loved Cluster Solitaire Diamond Ring",
    slug: "loved-cluster-gold-diamond-ring-v2",
    price: 46900,
    priceFormatted: "₹46,900",
    category: "rings",
    image: "/images/products/loved-cluster-gold-diamond-ring-v2.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "loved-prod-elara-platinum-ring",
    name: "Elara Recta Solitaire Platinum Ring",
    slug: "elara-recta-platinum-women-ring",
    price: 54775,
    priceFormatted: "₹54,775",
    category: "rings",
    image: "/images/products/elara-recta-platinum-women-ring.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "loved-prod-eternal-duo-ring",
    name: "Eternal Duo Platinum Men's Band",
    slug: "eternal-duo-platinum-mens-ring",
    price: 53782,
    priceFormatted: "₹53,782",
    category: "rings",
    image: "/images/products/eternal-duo-platinum-mens-ring.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },

  // 2. Necklaces (Demo Products)
  {
    id: "loved-prod-geo-necklace",
    name: "Gorgeous Geometric 18KT Diamond Necklace",
    slug: "loved-gorgeous-geometric-necklace-v2",
    price: 184500,
    priceFormatted: "₹1,84,500",
    category: "necklaces",
    image: "/images/products/loved-gorgeous-geometric-necklace-v2.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "loved-prod-glamorous-cosmos-choker",
    name: "Glamorous Cosmos 14KT Diamond Choker",
    slug: "glamorous-cosmos-14kt-diamond-necklace",
    price: 142000,
    priceFormatted: "₹1,42,000",
    category: "necklaces",
    image: "/images/products/glamorous-cosmos-14kt-diamond-necklace.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "loved-prod-eternal-shades-necklace",
    name: "Eternal Shades 14KT Diamond Pendant Necklace",
    slug: "eternal-shades-14kt-diamond-necklace",
    price: 126000,
    priceFormatted: "₹1,26,000",
    category: "necklaces",
    image: "/images/products/eternal-shades-14kt-diamond-necklace.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "loved-prod-statement-diamond-necklace",
    name: "Statement 14KT Gold Diamond Y-Necklace",
    slug: "statement-14kt-gold-diamond-necklace",
    price: 98500,
    priceFormatted: "₹98,500",
    category: "necklaces",
    image: "/images/products/orra/otn26v74.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },

  // 3. Earrings (Demo Products)
  {
    id: "loved-prod-celestial-starbust-earrings",
    name: "Celestial Starbust Yellow Stud Earrings",
    slug: "celestial-starbust-yellow-stud-earrings",
    price: 66727,
    priceFormatted: "₹66,727",
    category: "earrings",
    image: "/images/products/orra/celestial-starbust-stud.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "loved-prod-brilliance-drop-earrings",
    name: "Brilliance Drop Yellow Stud Earrings",
    slug: "brilliance-drop-yellow-stud-earrings",
    price: 57043,
    priceFormatted: "₹57,043",
    category: "earrings",
    image: "/images/products/orra/brilliance-drop-stud.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "loved-prod-swirl-studs",
    name: "Pretty Swirl Design Diamond Studs",
    slug: "pretty-swirl-design-diamond-studs",
    price: 37923,
    priceFormatted: "₹37,923",
    category: "earrings",
    image: "/images/products/loved-pretty-swirl-diamond-studs-v2.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "loved-prod-teardrop-earrings",
    name: "Sparkling Teardrop Design Diamond Earrings",
    slug: "sparkling-teardrop-design-diamond-earrings",
    price: 38713,
    priceFormatted: "₹38,713",
    category: "earrings",
    image: "/images/products/loved-sparkling-teardrop-earrings-v2.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },

  // 4. Bracelets (Demo Products)
  {
    id: "loved-prod-tennis-bracelet-1",
    name: "Loved Solitaire Diamond Tennis Bracelet",
    slug: "loved-solitaire-diamond-tennis-bracelet",
    price: 96800,
    priceFormatted: "₹96,800",
    category: "bracelets",
    image: "/images/products/loved-diamond-tennis-bracelet.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "loved-prod-tennis-bracelet-2",
    name: "Imperial Sparkle 18KT Diamond Tennis Bracelet",
    slug: "imperial-sparkle-18kt-diamond-tennis-bracelet",
    price: 134500,
    priceFormatted: "₹1,34,500",
    category: "bracelets",
    image: "/images/products/loved-diamond-tennis-bracelet.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "loved-prod-fashion-bracelet-1",
    name: "Royal Carriage 22KT Gold Fashion Bracelet",
    slug: "royal-carriage-22kt-gold-fashion-bracelet",
    price: 52400,
    priceFormatted: "₹52,400",
    category: "bracelets",
    image: "/images/products/fashion-gold-bracelet.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "loved-prod-fashion-bracelet-2",
    name: "Blossom Carve 18KT Diamond Fashion Bracelet",
    slug: "blossom-carve-18kt-diamond-fashion-bracelet",
    price: 68200,
    priceFormatted: "₹68,200",
    category: "bracelets",
    image: "/images/products/fashion-gold-bracelet.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },

  // 5. Pendants (Demo Products)
  {
    id: "loved-prod-solitaire-pendant",
    name: "Solitaire Glow 18KT Diamond Pendant",
    slug: "solitaire-glow-18kt-diamond-pendant",
    price: 32600,
    priceFormatted: "₹32,600",
    category: "pendants",
    image: "/images/products/solitaire-diamond-pendant.jpg",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "loved-prod-heart-pendant",
    name: "Everlasting Love Heart Diamond Pendant",
    slug: "everlasting-love-heart-diamond-pendant",
    price: 28900,
    priceFormatted: "₹28,900",
    category: "pendants",
    image: "/images/products/heart-love-diamond-pendant.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "loved-prod-religious-symbol-pendant",
    name: "Divine Sacred Religious Symbol Gold Pendant",
    slug: "divine-sacred-religious-symbol-gold-pendant",
    price: 24500,
    priceFormatted: "₹24,500",
    category: "pendants",
    image: "/images/products/religious-symbol-gold-pendant.jpg",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "loved-prod-initial-pendant",
    name: "Luxe Initial 'A' Diamond Gold Pendant",
    slug: "luxe-initial-a-diamond-gold-pendant",
    price: 19800,
    priceFormatted: "₹19,800",
    category: "pendants",
    image: "/images/products/initial-letter-diamond-pendant.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
];

interface FilterCategory {
  id: string;
  label: string;
  categoryKey: "all" | "rings" | "necklaces" | "earrings" | "bracelets" | "pendants";
}

const FILTER_CATEGORIES: FilterCategory[] = [
  { id: "all", label: "All", categoryKey: "all" },
  { id: "rings", label: "Rings", categoryKey: "rings" },
  { id: "necklaces", label: "Necklaces", categoryKey: "necklaces" },
  { id: "earrings", label: "Earrings", categoryKey: "earrings" },
  { id: "bracelets", label: "Bracelets", categoryKey: "bracelets" },
  { id: "pendants", label: "Pendants", categoryKey: "pendants" },
];

interface JewelryMostLovedProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export function JewelryMostLoved({
  title = "Our Most Loved Designs",
  subtitle = "Discover diamonds that become part of your most precious moments.",
  className,
}: JewelryMostLovedProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);

  // Filter products by selected category
  const filteredProducts = MOST_LOVED_PRODUCTS.filter((prod) => {
    if (activeCategory === "all") return true;
    return prod.category === activeCategory;
  });

  const pageCount = Math.ceil(filteredProducts.length / 2);

  const checkScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 10);
    const page = Math.round(el.scrollLeft / (el.clientWidth || 1));
    setCurrentPage(page);
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollLeft = 0;
    setCurrentPage(0);
    checkScroll();
  }, [activeCategory, checkScroll]);

  const scrollLeftAction = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollAmount = el.clientWidth < 640 ? el.clientWidth : 257;
    el.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    setTimeout(checkScroll, 350);
  };

  const scrollRightAction = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollAmount = el.clientWidth < 640 ? el.clientWidth : 257;
    el.scrollBy({ left: scrollAmount, behavior: "smooth" });
    setTimeout(checkScroll, 350);
  };

  const goToPage = (pageIndex: number) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollTo({ left: pageIndex * el.clientWidth, behavior: "smooth" });
    setTimeout(checkScroll, 350);
  };

  return (
    <section
      className={cn(
        "relative w-full overflow-hidden select-none pt-6 sm:pt-[39px] xl:pt-[48px] 2xl:pt-[56px] pb-8 sm:pb-[48px] xl:pb-[58px] 2xl:pb-[66px]",
        className
      )}
      style={{ backgroundColor: "#F3E3D0" }}
      aria-label="Our Most Loved Designs"
    >
      {/* 1. Centred Heading & Subtitle */}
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
          className="text-[19px] sm:text-[21px] xl:text-[25px] 2xl:text-[28px] font-normal text-[#111111] leading-tight tracking-[0.01em]"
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

      {/* 2. Six Category Filter Pills */}
      <div className="flex items-center justify-start sm:justify-center gap-2 sm:gap-[14px] xl:gap-[18px] 2xl:gap-[20px] px-4 mb-[15px] xl:mb-[20px] 2xl:mb-[24px] overflow-x-auto no-scrollbar">
        {FILTER_CATEGORIES.map((tab) => {
          const isActive = activeCategory === tab.categoryKey;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.categoryKey)}
              className={cn(
                "h-[30px] sm:h-[32px] xl:h-[36px] 2xl:h-[40px] rounded-full text-[11px] sm:text-[11.5px] xl:text-[13px] 2xl:text-[14px] font-normal transition-all duration-200 cursor-pointer flex items-center justify-center border-0 focus:outline-none shrink-0",
                tab.id === "all" ? "w-[58px] sm:w-[66px] xl:w-[76px] 2xl:w-[84px]" : "px-[16px] sm:px-[22px] xl:px-[26px] 2xl:px-[30px]",
                isActive
                  ? "bg-[#000000] text-[#FFFFFF]"
                  : "bg-[#FFFFFF] text-[#111111] hover:bg-[#F9F9F9]"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 3. Product Carousel Row Container: ~1271px width scaling to 1600px on 2xl */}
      <div className="relative mx-auto w-full max-w-[1271px] xl:max-w-[1440px] 2xl:max-w-[1600px] px-4 md:px-0">
        {/* Left Arrow Navigation Button */}
        <button
          type="button"
          onClick={scrollLeftAction}
          disabled={!canScrollLeft}
          aria-label="Previous products"
          className={cn(
            "flex absolute left-0.5 sm:-left-[14px] xl:-left-[18px] top-[85px] min-[390px]:top-[95px] sm:top-[121px] xl:top-[136px] 2xl:top-[150px] -translate-y-1/2 z-20 w-[28px] h-[28px] sm:w-[30px] sm:h-[30px] xl:w-[36px] xl:h-[36px] 2xl:w-[40px] 2xl:h-[40px] rounded-full items-center justify-center border-0 transition-all duration-200 focus:outline-none cursor-pointer shadow-md",
            canScrollLeft
              ? "bg-[#FFFFFF] text-[#333333] opacity-100 shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:bg-[#FAFAFA] active:scale-95"
              : "opacity-0 sm:opacity-75 sm:bg-[#EDE0CD]/75 sm:text-[#B0A696]/60 cursor-default pointer-events-none"
          )}
        >
          <ChevronLeft className="w-3.5 h-3.5 xl:w-4 xl:h-4 stroke-[2]" />
        </button>

        {/* Product Cards Row - Mobile: Exactly 2 cards per view (w-[calc((100%-12px)/2)]) */}
        <div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="flex items-start gap-3 sm:gap-[14px] xl:gap-[18px] 2xl:gap-[20px] overflow-x-auto scrollbar-none scroll-smooth pb-1 snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="w-[calc((100%-12px)/2)] sm:w-[243px] xl:w-[272px] 2xl:w-[300px] shrink-0 group flex flex-col select-none snap-start"
            >
              {/* Product Image Square Container: Pure White background with zero border */}
              <div className="relative w-full aspect-square sm:w-[243px] sm:h-[243px] xl:w-[272px] xl:h-[272px] 2xl:w-[300px] 2xl:h-[300px] rounded-[7px] 2xl:rounded-[10px] bg-white border-0 overflow-hidden shadow-none">
                <Link
                  href={`/products/${product.slug}`}
                  className="relative w-full h-full block focus:outline-none"
                >
                  <AppImage
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                    sizes="(min-width: 1536px) 300px, (min-width: 1280px) 272px, (min-width: 640px) 243px, 50vw"
                  />
                </Link>

                {/* Wishlist Heart Icon */}
                <JewelryWishlistHeart
                  productId={product.id}
                  className="top-[8px] right-[8px]"
                />
              </div>

              {/* Product Information */}
              <div className="flex flex-col text-left mt-[8px] sm:mt-[10px] xl:mt-[12px] 2xl:mt-[14px]">
                {/* Price */}
                <span className="text-[12px] xl:text-[13.5px] 2xl:text-[15px] font-semibold text-[#111111] leading-none tracking-tight">
                  {product.priceFormatted}
                </span>

                {/* Name */}
                <Link
                  href={`/products/${product.slug}`}
                  className="mt-[4px] sm:mt-[5px] xl:mt-[6px] text-[10.5px] xl:text-[12px] 2xl:text-[13px] font-normal text-[#292524] truncate leading-tight hover:text-[#000000] focus:outline-none"
                  title={product.name}
                >
                  {product.name}
                </Link>

                {/* Offer */}
                <span className="mt-[3px] sm:mt-[3.5px] xl:mt-[4px] text-[9.5px] xl:text-[10.5px] 2xl:text-[11.5px] font-semibold text-[#008A12] leading-none">
                  {product.offer}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Right Arrow Navigation Button */}
        <button
          type="button"
          onClick={scrollRightAction}
          disabled={!canScrollRight}
          aria-label="Next products"
          className={cn(
            "flex absolute right-0.5 sm:-right-[14px] xl:-right-[18px] top-[85px] min-[390px]:top-[95px] sm:top-[121px] xl:top-[136px] 2xl:top-[150px] -translate-y-1/2 z-20 w-[28px] h-[28px] sm:w-[30px] sm:h-[30px] xl:w-[36px] xl:h-[36px] 2xl:w-[40px] 2xl:h-[40px] rounded-full items-center justify-center border-0 transition-all duration-200 focus:outline-none cursor-pointer shadow-md",
            canScrollRight
              ? "bg-[#FFFFFF] text-[#222222] opacity-100 shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:bg-[#FAFAFA] active:scale-95"
              : "opacity-0 sm:opacity-50 sm:bg-[#FFFFFF]/60 sm:text-[#A0A0A0] cursor-default pointer-events-none"
          )}
        >
          <ChevronRight className="w-3.5 h-3.5 xl:w-4 xl:h-4 stroke-[2]" />
        </button>

        {/* Mobile Slide Controls: <  • • •  > below the cards */}
        {pageCount > 1 && (
          <div className="flex sm:hidden items-center justify-center gap-3 mt-3.5">
            <button
              type="button"
              onClick={scrollLeftAction}
              disabled={!canScrollLeft}
              aria-label="Previous products slide"
              className={cn(
                "p-1 transition-colors focus:outline-none cursor-pointer",
                canScrollLeft ? "text-black/80 hover:text-black" : "text-black/25 cursor-default"
              )}
            >
              <ChevronLeft className="w-3.5 h-3.5 stroke-[2]" />
            </button>

            <div className="flex items-center gap-[8px]">
              {Array.from({ length: pageCount }).map((_, i) => {
                const isActive = i === currentPage;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => goToPage(i)}
                    aria-label={`Go to slide page ${i + 1}`}
                    aria-current={isActive ? "true" : undefined}
                    className="p-0 border-0 bg-transparent focus:outline-none cursor-pointer flex items-center justify-center"
                  >
                    <span
                      className={cn(
                        "block transition-all duration-300 rounded-full",
                        isActive
                          ? "w-[7px] h-[7px] bg-[#8C6018]"
                          : "w-[5px] h-[5px] bg-[#B08D55]/50 hover:bg-[#8C6018]/70"
                      )}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={scrollRightAction}
              disabled={!canScrollRight}
              aria-label="Next products slide"
              className={cn(
                "p-1 transition-colors focus:outline-none cursor-pointer",
                canScrollRight ? "text-black/80 hover:text-black" : "text-black/25 cursor-default"
              )}
            >
              <ChevronRight className="w-3.5 h-3.5 stroke-[2]" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
