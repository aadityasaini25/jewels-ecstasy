"use client";

import React from "react";
import Link from "next/link";
import { AppImage } from "@/components/ui/app-image";
import { cn } from "@/lib/utils";

interface JewelryShopByGenderProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export function JewelryShopByGender({
  title = "Shop by Gender",
  subtitle = "Discover jewellery crafted with timeless elegance for him & her.",
  className,
}: JewelryShopByGenderProps) {
  return (
    <section
      className={cn(
        "relative w-full bg-[#FAF8F5] select-none transition-colors",
        "py-8 sm:py-12 md:py-16",
        className
      )}
      aria-label="Shop by Gender"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* 1. Refined Luxury Section Heading */}
        <div className="text-center px-4 mb-6 sm:mb-8 md:mb-10">
          {/* Decorative Gold Diamond Ornament with Flanking Lines */}
          <div className="flex items-center justify-center gap-2.5 sm:gap-3.5 mb-2 sm:mb-2.5">
            <span className="w-8 sm:w-14 h-[1px] bg-[#C5A059]/40" aria-hidden="true" />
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
            <span className="w-8 sm:w-14 h-[1px] bg-[#C5A059]/40" aria-hidden="true" />
          </div>

          {/* Editorial Serif Heading */}
          <h2
            className="text-[22px] sm:text-[28px] md:text-[32px] font-normal text-[#241D1A] leading-[1.2] tracking-[0.01em]"
            style={{ fontFamily: '"Playfair Display", "Cormorant Garamond", Georgia, serif' }}
          >
            {title}
          </h2>

          {/* Subtitle */}
          {subtitle && (
            <p className="font-sans text-[12px] sm:text-[14px] text-[#6B635B] font-normal mt-1.5 max-w-xl mx-auto leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        {/* 2. Gender Banners: 2 Cards (For Her & For Him) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-7">
          {/* CARD 1: FOR HER */}
          <Link
            href="/categories/diamond-jewellery"
            className="group relative block w-full aspect-[1.91/1] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#F2EDE4] border border-[#EBE1D5] shadow-[0_4px_20px_rgba(36,29,26,0.05)] transition-all duration-300 hover:shadow-[0_12px_32px_rgba(36,29,26,0.12)] hover:border-[#D4AF37]/50"
            aria-label="Shop Jewellery for Her"
          >
            <AppImage
              src="/images/for-her-banner.webp"
              alt="Shop Jewellery for Her"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500 ease-out"
              priority
            />

            {/* Frosted Glass 'SHOP NOW' Pill Button (Positioned Bottom-Right matching reference) */}
            <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-7 z-10 pointer-events-none">
              <span className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full border border-white/80 bg-white/20 backdrop-blur-md text-white text-[11px] sm:text-[12px] font-semibold tracking-wider uppercase shadow-sm group-hover:bg-white group-hover:text-[#4A0B16] transition-all duration-300">
                SHOP NOW
              </span>
            </div>
          </Link>

          {/* CARD 2: FOR HIM */}
          <Link
            href="/categories/rings?gender=men"
            className="group relative block w-full aspect-[1.91/1] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#F2EDE4] border border-[#EBE1D5] shadow-[0_4px_20px_rgba(36,29,26,0.05)] transition-all duration-300 hover:shadow-[0_12px_32px_rgba(36,29,26,0.12)] hover:border-[#D4AF37]/50"
            aria-label="Shop Jewellery for Him"
          >
            <AppImage
              src="/images/for-him-banner.webp"
              alt="Shop Jewellery for Him"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500 ease-out"
              priority
            />

            {/* Frosted Glass 'SHOP NOW' Pill Button (Positioned Bottom-Left matching reference) */}
            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-7 z-10 pointer-events-none">
              <span className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full border border-white/80 bg-white/20 backdrop-blur-md text-white text-[11px] sm:text-[12px] font-semibold tracking-wider uppercase shadow-sm group-hover:bg-white group-hover:text-[#4A0B16] transition-all duration-300">
                SHOP NOW
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
