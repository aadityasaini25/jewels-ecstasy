"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { AppImage } from "@/components/ui/app-image";
import { cn } from "@/lib/utils";

export interface GenderCategoryItem {
  id: string;
  title: string;
  tagline: string;
  href: string;
  image: string;
  alt: string;
}

const GENDER_CATEGORIES: GenderCategoryItem[] = [
  {
    id: "women",
    title: "Women's Jewellery",
    tagline: "Diamond necklaces, bridal sets & solitaires",
    href: "/categories/diamond-jewellery",
    image: "/images/gender/women-jewellery.jpg",
    alt: "Women's Jewellery - Elegant diamond necklace, earrings and solitaire pieces",
  },
  {
    id: "men",
    title: "Men's Jewellery",
    tagline: "Kadas, signet rings & platinum bands",
    href: "/categories/rings",
    image: "/images/gender/men-jewellery.jpg",
    alt: "Men's Jewellery - Sophisticated solid gold ring and masculine accessories",
  },
  {
    id: "kids",
    title: "Kids' Jewellery",
    tagline: "Delicate pendants, cute studs & bracelets",
    href: "/categories/pendants",
    image: "/images/gender/kids-jewellery.jpg",
    alt: "Kids' Jewellery - Delicate gold floral pendant and sweet stud earrings",
  },
];

interface JewelryShopByGenderProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export function JewelryShopByGender({
  title = "Shop by Gender",
  subtitle = "Discover jewellery designed for every generation.",
  className,
}: JewelryShopByGenderProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);

  // Track active slide on mobile horizontal scroll
  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollLeft = el.scrollLeft;
    const cardWidth = el.offsetWidth * 0.82;
    const newIndex = Math.round(scrollLeft / cardWidth);
    if (newIndex >= 0 && newIndex < GENDER_CATEGORIES.length) {
      setActiveMobileIndex(newIndex);
    }
  };

  const scrollToSlide = (idx: number) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const cardWidth = el.offsetWidth * 0.82;
    el.scrollTo({
      left: idx * cardWidth,
      behavior: "smooth",
    });
    setActiveMobileIndex(idx);
  };

  return (
    <section
      className={cn(
        "relative w-full bg-[#FAF8F5] select-none transition-colors",
        "py-8 sm:py-18 md:py-20 lg:py-24 xl:py-28 2xl:py-32",
        className
      )}
      aria-label="Shop by Gender"
    >
      <div className="mx-auto w-full max-w-[1285px] xl:max-w-[1440px] 2xl:max-w-[1600px] px-3 sm:px-6 lg:px-8 2xl:px-12">
        {/* 1. Refined Luxury Section Heading */}
        <div className="text-center px-4 mb-5 sm:mb-12 md:mb-14 lg:mb-16">
          {/* Decorative Gold Diamond Ornament with Flanking Lines */}
          <div className="flex items-center justify-center gap-2.5 sm:gap-3.5 mb-2 sm:mb-3">
            <span className="w-6 sm:w-12 lg:w-16 h-[1px] bg-[#C5A059]/40" aria-hidden="true" />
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
            <span className="w-6 sm:w-12 lg:w-16 h-[1px] bg-[#C5A059]/40" aria-hidden="true" />
          </div>

          {/* Editorial Serif Heading */}
          <h2
            className="text-[20px] sm:text-[30px] md:text-[34px] lg:text-[38px] xl:text-[42px] font-normal text-[#241D1A] leading-[1.2] tracking-[0.01em]"
            style={{ fontFamily: '"Playfair Display", "Cormorant Garamond", Georgia, serif' }}
          >
            {title}
          </h2>

          {/* Sans-serif Subtitle */}
          {subtitle && (
            <p className="font-sans text-[11.5px] sm:text-[14px] md:text-[15px] xl:text-[16px] text-[#6B635B] font-normal mt-1.5 sm:mt-2.5 max-w-xl mx-auto leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        {/* 2. Mobile View: 1 Featured Women Card + 2-Column Men & Kids Grid (Matching Joyalukkas Reference) */}
        <div className="block md:hidden">
          {/* Featured Card: Women */}
          {GENDER_CATEGORIES[0] && (
            <Link
              href={GENDER_CATEGORIES[0].href}
              className="group block w-full rounded-[14px] overflow-hidden bg-white border border-[#EDE4D9] shadow-2xs mb-3 min-w-0"
            >
              <div className="relative w-full aspect-[16/11] bg-[#F2EDE4]">
                <AppImage
                  src={GENDER_CATEGORIES[0].image}
                  alt={GENDER_CATEGORIES[0].alt}
                  fill
                  sizes="100vw"
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="px-4 py-3 flex items-center justify-between bg-white border-t border-[#F2ECE4]">
                <span className="font-serif text-[15px] text-[#241D1A] font-normal">
                  Women
                </span>
                <span className="text-[12px] font-medium text-[#841319] hover:underline flex items-center gap-1">
                  Explore more
                </span>
              </div>
            </Link>
          )}

          {/* Row 2: Men & Kids (2 Equal Columns) */}
          <div className="grid grid-cols-2 gap-3 min-w-0">
            {GENDER_CATEGORIES.slice(1, 3).map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group block w-full rounded-[14px] overflow-hidden bg-white border border-[#EDE4D9] shadow-2xs min-w-0"
              >
                <div className="relative w-full aspect-square bg-[#F2EDE4]">
                  {/* Try-On badge matching reference */}
                  <span className="absolute top-2 left-2 z-10 text-[9px] font-medium bg-white/95 text-[#241D1A] px-2 py-0.5 rounded-sm shadow-xs border border-black/5">
                    ✦ Try-On
                  </span>
                  <AppImage
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="50vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="px-3 py-2.5 flex items-center justify-between bg-white border-t border-[#F2ECE4]">
                  <span className="font-serif text-[13.5px] text-[#241D1A] font-normal">
                    {item.id === "men" ? "Men" : "Kids"}
                  </span>
                  <span className="text-[10.5px] font-medium text-[#841319] hover:underline">
                    Explore more
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* 3. Desktop & Tablet View (md:): Original 3 Equal-width Columns (Preserved 100%) */}
        <div className="hidden md:grid md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 xl:gap-9 2xl:gap-10">
          {GENDER_CATEGORIES.map((item, idx) => (
            <div key={item.id} className="w-full">
              <Link
                href={item.href}
                className={cn(
                  "group block w-full rounded-[18px] focus:outline-none",
                  "focus-visible:ring-2 focus-visible:ring-[#8C6018] focus-visible:ring-offset-4"
                )}
                aria-label={`Explore ${item.title}`}
              >
                {/* Image Container with Soft Rounded Corners (16-18px), Clean Ring & Subtle Shadow */}
                <div
                  className={cn(
                    "relative w-full aspect-[4/4.3] sm:aspect-[4/4.4] md:aspect-[3/3.5] lg:aspect-[4/4.3] xl:aspect-[4/4.2]",
                    "rounded-[16px] sm:rounded-[18px] overflow-hidden bg-[#F2EDE4]",
                    "ring-1 ring-[#E8DFD3]/80 shadow-[0_4px_20px_rgba(36,29,26,0.04)]",
                    "group-hover:shadow-[0_16px_36px_rgba(140,96,24,0.14)]",
                    "group-hover:ring-[#C5A059]/60 transition-all duration-500"
                  )}
                >
                  <AppImage
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1536px) 500px, (min-width: 1024px) 33vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 motion-safe:transition-transform motion-safe:duration-700 ease-out"
                    priority={idx === 0}
                  />

                  {/* Gentle Ambient Corner Accent Shimmer on Hover */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                {/* Category Details Underneath Image */}
                <div className="mt-4 sm:mt-5 text-center flex flex-col items-center">
                  <h3
                    className="text-[19px] sm:text-[21px] lg:text-[22px] xl:text-[24px] font-normal text-[#241D1A] group-hover:text-[#8C6018] transition-colors duration-300 leading-snug tracking-[0.01em]"
                    style={{ fontFamily: '"Playfair Display", "Cormorant Garamond", Georgia, serif' }}
                  >
                    {item.title}
                  </h3>

                  <p className="font-sans text-[12.5px] sm:text-[13.5px] lg:text-[14px] text-[#7A7169] mt-1 font-normal leading-normal">
                    {item.tagline}
                  </p>

                  {/* Subtle Gold-Accented "Explore Collection" Link with Arrow */}
                  <div className="mt-2.5 sm:mt-3 inline-flex items-center gap-1.5 text-[12px] sm:text-[13px] font-medium tracking-[0.04em] uppercase text-[#8C6018] group-hover:text-[#5E3F0A] transition-colors duration-300">
                    <span>Explore Collection</span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 motion-safe:transition-transform duration-300"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
