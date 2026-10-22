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
  category: "rings" | "earrings" | "bracelets" | "necklaces" | "bangles";
  image: string;
  offer: string;
}

export const MOST_LOVED_PRODUCTS: LovedProductItem[] = [
  // 1. Pretty Swirl Design Diamond Studs
  {
    id: "loved-prod-swirl-studs-1",
    name: "Pretty Swirl Design Diamond Studs",
    slug: "pretty-swirl-design-diamond-studs",
    price: 37923,
    priceFormatted: "₹37,923",
    category: "earrings",
    image: "/images/products/loved-pretty-swirl-diamond-studs-v2.jpg",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  // 2. Gorgeous Geometric Rose Gold Necklace
  {
    id: "loved-prod-geo-necklace-2",
    name: "Gorgeous Geometric Rose Gold Necklace",
    slug: "gorgeous-geometric-rose-gold-necklace",
    price: 91668,
    priceFormatted: "₹91,668",
    category: "necklaces",
    image: "/images/products/loved-gorgeous-geometric-necklace-v2.jpg",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  // 3. Floral Yellow Gold and Diamond Finger Ring
  {
    id: "loved-prod-floral-ring-3",
    name: "Floral Yellow Gold and Diamond Finger Ring",
    slug: "floral-yellow-gold-and-diamond-finger-ring",
    price: 24557,
    priceFormatted: "₹24,557",
    category: "rings",
    image: "/images/products/loved-floral-gold-diamond-ring-v2.jpg",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  // 4. Sparkling Teardrop Design Diamond Earrings
  {
    id: "loved-prod-teardrop-earrings-4",
    name: "Sparkling Teardrop Design Diamond Earrings",
    slug: "sparkling-teardrop-design-diamond-earrings",
    price: 38713,
    priceFormatted: "₹38,713",
    category: "earrings",
    image: "/images/products/loved-sparkling-teardrop-earrings-v2.jpg",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  // 5. Cluster Yellow Gold Diamond Ring
  {
    id: "loved-prod-cluster-ring-5",
    name: "Cluster Yellow Gold Diamond Ring",
    slug: "cluster-yellow-gold-diamond-ring",
    price: 48689,
    priceFormatted: "₹48,689",
    category: "rings",
    image: "/images/products/loved-cluster-gold-diamond-ring-v2.jpg",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  // 6. Classic Brilliance Diamond Tennis Bracelet
  {
    id: "loved-prod-tennis-bracelet-6",
    name: "Classic Brilliance Diamond Tennis Bracelet",
    slug: "classic-brilliance-diamond-tennis-bracelet",
    price: 114500,
    priceFormatted: "₹1,14,500",
    category: "bracelets",
    image: "/images/products/loved-diamond-tennis-bracelet.jpg",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  // Additional items for each category
  {
    id: "swirling-shades-14kt-ring",
    name: "Swirling Shades 14KT Diamond Ring",
    slug: "swirling-shades-14kt-diamond-ring",
    price: 262948,
    priceFormatted: "₹2,62,948",
    category: "rings",
    image: "/images/products/swirling-shades-14kt-diamond-ring.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "moonlit-shades-9kt-ring",
    name: "Moonlit Shades 9KT Diamond Ring",
    slug: "moonlit-shades-9kt-diamond-ring",
    price: 28905,
    priceFormatted: "₹28,905",
    category: "rings",
    image: "/images/products/moonlit-shades-9kt-diamond-ring.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "sparkling-cosmos-14kt-earrings",
    name: "Sparkling Cosmos 14KT Diamond Earrings",
    slug: "sparkling-cosmos-14kt-diamond-earrings",
    price: 129913,
    priceFormatted: "₹1,29,913",
    category: "earrings",
    image: "/images/products/sparkling-cosmos-14kt-diamond-earrings.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "eternal-shades-14kt-necklace",
    name: "Eternal Shades 14KT Diamond Necklace",
    slug: "eternal-shades-14kt-diamond-necklace",
    price: 115334,
    priceFormatted: "₹1,15,334",
    category: "necklaces",
    image: "/images/products/eternal-shades-14kt-diamond-necklace.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "glamorous-cosmos-14kt-necklace",
    name: "Glamorous Cosmos 14KT Diamond Necklace",
    slug: "glamorous-cosmos-14kt-diamond-necklace",
    price: 154244,
    priceFormatted: "₹1,54,244",
    category: "necklaces",
    image: "/images/products/glamorous-cosmos-14kt-diamond-necklace.png",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "traditional-peacock-bangles",
    name: "Traditional Peacock 22KT Gold Bangles",
    slug: "traditional-peacock-22kt-gold-bangles",
    price: 188500,
    priceFormatted: "₹1,88,500",
    category: "bangles",
    image: "https://images.unsplash.com/photo-1611591475837-a2f074be2162?auto=format&fit=crop&w=800&q=85",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "lustrous-align-gold-bangle",
    name: "Lustrous Align Gold Bangle",
    slug: "lustrous-align-gold-bangle",
    price: 324602,
    priceFormatted: "₹3,24,602",
    category: "bangles",
    image: "https://cdn.joyalukkas.in/media/catalog/product/d/s/ds1300093481_1.jpg",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
];

interface FilterCategory {
  id: string;
  label: string;
  categoryKey: "all" | "rings" | "earrings" | "bracelets" | "necklaces" | "bangles";
}

const FILTER_CATEGORIES: FilterCategory[] = [
  { id: "all", label: "All", categoryKey: "all" },
  { id: "rings", label: "Rings", categoryKey: "rings" },
  { id: "earrings", label: "Earrings", categoryKey: "earrings" },
  { id: "bracelets", label: "Bracelets", categoryKey: "bracelets" },
  { id: "necklaces", label: "Necklaces", categoryKey: "necklaces" },
  { id: "bangles", label: "Bangles", categoryKey: "bangles" },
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

  // Filter products by selected category
  const filteredProducts = MOST_LOVED_PRODUCTS.filter((prod) => {
    if (activeCategory === "all") return true;
    return prod.category === activeCategory;
  });

  const checkScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 10);
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollLeft = 0;
    checkScroll();
  }, [activeCategory, checkScroll]);

  const scrollLeftAction = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollBy({ left: -257, behavior: "smooth" });
    setTimeout(checkScroll, 350);
  };

  const scrollRightAction = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollBy({ left: 257, behavior: "smooth" });
    setTimeout(checkScroll, 350);
  };

  return (
    <section
      className={cn(
        "relative w-full overflow-hidden select-none pt-[39px] xl:pt-[48px] 2xl:pt-[56px] pb-[48px] xl:pb-[58px] 2xl:pb-[66px]",
        className
      )}
      style={{ backgroundColor: "#F3E3D0" }}
      aria-label="Our Most Loved Designs"
    >
      {/* 1. Centred Heading & Subtitle */}
      <div className="text-center px-4 mb-[16px] xl:mb-[22px] 2xl:mb-[26px]">
        <h2
          className="text-[20px] sm:text-[21px] xl:text-[25px] 2xl:text-[28px] font-normal text-[#111111] leading-tight tracking-[0.01em]"
          style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
        >
          {title}
        </h2>
        {subtitle ? (
          <p className="font-sans text-[12px] xl:text-[13.5px] 2xl:text-[15px] text-[#292524] font-normal mt-[8px] tracking-normal">
            {subtitle}
          </p>
        ) : null}
      </div>

      {/* 2. Six Category Filter Pills */}
      <div className="flex items-center justify-center gap-[14px] xl:gap-[18px] 2xl:gap-[20px] px-4 mb-[15px] xl:mb-[20px] 2xl:mb-[24px] overflow-x-auto no-scrollbar">
        {FILTER_CATEGORIES.map((tab) => {
          const isActive = activeCategory === tab.categoryKey;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.categoryKey)}
              className={cn(
                "h-[32px] xl:h-[36px] 2xl:h-[40px] rounded-full text-[11.5px] xl:text-[13px] 2xl:text-[14px] font-normal transition-all duration-200 cursor-pointer flex items-center justify-center border-0 focus:outline-none shrink-0",
                tab.id === "all" ? "w-[66px] xl:w-[76px] 2xl:w-[84px]" : "px-[22px] xl:px-[26px] 2xl:px-[30px]",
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
            "hidden sm:flex absolute -left-[14px] xl:-left-[18px] top-[121px] xl:top-[136px] 2xl:top-[150px] -translate-y-1/2 z-20 w-[30px] h-[30px] xl:w-[36px] xl:h-[36px] 2xl:w-[40px] 2xl:h-[40px] rounded-full items-center justify-center border-0 transition-all duration-200 focus:outline-none cursor-pointer",
            canScrollLeft
              ? "bg-[#FFFFFF] text-[#333333] shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:bg-[#FAFAFA]"
              : "bg-[#EDE0CD]/75 text-[#B0A696]/60 cursor-default opacity-80"
          )}
        >
          <ChevronLeft className="w-3.5 h-3.5 xl:w-4 xl:h-4 stroke-[1.8]" />
        </button>

        {/* Product Cards Row */}
        <div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="flex items-start gap-[14px] xl:gap-[18px] 2xl:gap-[20px] overflow-x-auto scrollbar-none scroll-smooth pb-1"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="w-[243px] xl:w-[272px] 2xl:w-[300px] shrink-0 group flex flex-col select-none"
            >
              {/* Product Image Square Container */}
              <div className="relative w-[243px] xl:w-[272px] 2xl:w-[300px] h-[243px] xl:h-[272px] 2xl:h-[300px] rounded-[7px] 2xl:rounded-[10px] bg-[#F6F6F6] overflow-hidden">
                <Link
                  href={`/products/${product.slug}`}
                  className="relative w-full h-full block focus:outline-none"
                >
                  <AppImage
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                    sizes="(min-width: 1536px) 300px, (min-width: 1280px) 272px, 243px"
                  />
                </Link>

                {/* Wishlist Heart Icon */}
                <JewelryWishlistHeart
                  productId={product.id}
                  className="top-[8px] right-[8px]"
                />
              </div>

              {/* Product Information */}
              <div className="flex flex-col text-left mt-[10px] xl:mt-[12px] 2xl:mt-[14px]">
                {/* Price */}
                <span className="text-[12px] xl:text-[13.5px] 2xl:text-[15px] font-semibold text-[#111111] leading-none tracking-tight">
                  {product.priceFormatted}
                </span>

                {/* Name */}
                <Link
                  href={`/products/${product.slug}`}
                  className="mt-[5px] xl:mt-[6px] text-[10.5px] xl:text-[12px] 2xl:text-[13px] font-normal text-[#292524] truncate leading-tight hover:text-[#000000] focus:outline-none"
                  title={product.name}
                >
                  {product.name}
                </Link>

                {/* Offer */}
                <span className="mt-[3.5px] xl:mt-[4px] text-[9.5px] xl:text-[10.5px] 2xl:text-[11.5px] font-semibold text-[#008A12] leading-none">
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
            "hidden sm:flex absolute -right-[14px] xl:-right-[18px] top-[121px] xl:top-[136px] 2xl:top-[150px] -translate-y-1/2 z-20 w-[30px] h-[30px] xl:w-[36px] xl:h-[36px] 2xl:w-[40px] 2xl:h-[40px] rounded-full items-center justify-center border-0 transition-all duration-200 focus:outline-none cursor-pointer",
            canScrollRight
              ? "bg-[#FFFFFF] text-[#222222] shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:bg-[#FAFAFA]"
              : "bg-[#FFFFFF]/60 text-[#A0A0A0] cursor-default opacity-50"
          )}
        >
          <ChevronRight className="w-3.5 h-3.5 xl:w-4 xl:h-4 stroke-[1.8]" />
        </button>
      </div>
    </section>
  );
}
