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
        // Proper, luxurious vertical section gap
        "py-14 sm:py-18 md:py-20 lg:py-24 xl:py-28 2xl:py-32",
        className
      )}
      aria-label="Shop by Gender"
    >
      <div className="mx-auto w-full max-w-[1285px] xl:max-w-[1440px] 2xl:max-w-[1600px] px-4 sm:px-6 lg:px-8 2xl:px-12">
        {/* 1. Refined Luxury Section Heading */}
        <div className="text-center px-4 mb-10 sm:mb-12 md:mb-14 lg:mb-16">
          {/* Decorative Gold Diamond Ornament with Delicate Flanking Lines */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-3 sm:mb-3.5">
            <span
              className="w-8 sm:w-12 lg:w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/40 to-[#8C6018]"
              aria-hidden="true"
            />
            <div className="relative flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#8C6018]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {/* Traditional Brilliant Faceted Diamond Icon */}
                <path d="M12 2.5 L21 9 L12 21.5 L3 9 Z" />
                <path d="M3 9 L21 9" strokeWidth="1.2" />
                <path d="M7.5 9 L12 21.5 L16.5 9" strokeWidth="1.2" />
                <path d="M7.5 9 L12 2.5 L16.5 9" strokeWidth="1.2" />
              </svg>
            </div>
            <span
              className="w-8 sm:w-12 lg:w-16 h-[1px] bg-gradient-to-l from-transparent via-[#C5A059]/40 to-[#8C6018]"
              aria-hidden="true"
            />
          </div>

          {/* Editorial Serif Heading */}
          <h2
            className="text-[26px] sm:text-[30px] md:text-[34px] lg:text-[38px] xl:text-[42px] font-normal text-[#241D1A] leading-[1.2] tracking-[0.01em]"
            style={{ fontFamily: '"Playfair Display", "Cormorant Garamond", Georgia, serif' }}
          >
            {title}
          </h2>

          {/* Sans-serif Subtitle */}
          {subtitle && (
            <p className="font-sans text-[13px] sm:text-[14px] md:text-[15px] xl:text-[16px] text-[#6B635B] font-normal mt-2 sm:mt-2.5 max-w-xl mx-auto leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        {/* 2. Three Category Cards */}
        {/* Desktop & Tablet: 3 Equal-width Columns | Mobile: Smooth Horizontal Snap Carousel */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className={cn(
            "flex md:grid md:grid-cols-3",
            "gap-5 sm:gap-6 lg:gap-8 xl:gap-9 2xl:gap-10",
            "overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar",
            "pb-3 md:pb-0 px-4 sm:px-6 md:px-0 -mx-4 sm:-mx-6 md:mx-0"
          )}
        >
          {GENDER_CATEGORIES.map((item, idx) => (
            <div
              key={item.id}
              className="w-[82vw] sm:w-[50vw] md:w-auto shrink-0 snap-center"
            >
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
                    sizes="(min-width: 1536px) 500px, (min-width: 1024px) 33vw, (min-width: 768px) 33vw, 85vw"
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

        {/* 3. Mobile Indicator Dots (Only visible on small viewports) */}
        <div className="flex md:hidden items-center justify-center gap-2 mt-6">
          {GENDER_CATEGORIES.map((cat, i) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => scrollToSlide(i)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                activeMobileIndex === i
                  ? "w-6 bg-[#8C6018]"
                  : "w-1.5 bg-[#D5C7B5] hover:bg-[#B6A38F]"
              )}
              aria-label={`Go to ${cat.title}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
