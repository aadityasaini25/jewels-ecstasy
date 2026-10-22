"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface TrustBenefitItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export function JewelryTrustBar({ className }: { className?: string }) {
  const benefits: TrustBenefitItem[] = [
    {
      id: "certified",
      label: "100% Certified",
      icon: (
        /* Circular Guarantee Seal with Rupee Symbol */
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-[20px] h-[20px] 2xl:w-[21px] 2xl:h-[21px] text-[#8C6018]"
          aria-hidden="true"
        >
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          {/* Rupee Currency Symbol in Center */}
          <path d="M9.5 9.2h5" strokeWidth="1.6" />
          <path d="M9.5 11.6h5" strokeWidth="1.6" />
          <path d="M9.5 9.2c1.4 0 2.4.7 2.4 1.8 0 1.2-1 1.8-2.4 1.8l3.4 3.8" strokeWidth="1.6" />
        </svg>
      ),
    },
    {
      id: "exchange-15",
      label: "15 Day Exchange",
      icon: (
        /* Calendar with Badge Icon */
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-[20px] h-[20px] 2xl:w-[21px] 2xl:h-[21px] text-[#8C6018]"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="17" rx="2.5" />
          <path d="M16 2v4" />
          <path d="M8 2v4" />
          <path d="M3 9.5h18" />
          {/* Calendar Badge: 15 / check */}
          <circle cx="15.5" cy="15.5" r="3.2" fill="#8C6018" stroke="none" />
          <path d="M14.5 14.5v2M16 15.5h-1.5" stroke="#FAF7F2" strokeWidth="1.2" />
        </svg>
      ),
    },
    {
      id: "lifetime-exchange",
      label: "Lifetime Exchange",
      icon: (
        /* 12-Notched Rosette Seal with Checkmark */
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-[20px] h-[20px] 2xl:w-[21px] 2xl:h-[21px] text-[#8C6018]"
          aria-hidden="true"
        >
          <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
          <path d="m9 12 2 2 4-4" strokeWidth="1.9" />
        </svg>
      ),
    },
    {
      id: "warranty",
      label: "One Year Warranty",
      icon: (
        /* Circular Synchronized Protection / Warranty Arrows */
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-[20px] h-[20px] 2xl:w-[21px] 2xl:h-[21px] text-[#8C6018]"
          aria-hidden="true"
        >
          <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
          <path d="M21 21v-5h-5" />
          <circle cx="12" cy="12" r="1.5" fill="#8C6018" stroke="none" />
        </svg>
      ),
    },
  ];

  return (
    <section
      className={cn(
        "relative w-full bg-[#FAF7F2] border-y border-[#EDE6DC] py-9 sm:py-11 md:py-13 lg:py-15 2xl:py-18 select-none transition-colors",
        className
      )}
      aria-label="Jewellery Trust & Assurance Benefits"
    >
      <div className="mx-auto w-full max-w-[1400px] xl:max-w-[1540px] 2xl:max-w-[1680px] px-4 sm:px-6 lg:px-8 2xl:px-12">
        {/* Desktop & Tablet: Centred Single Horizontal Row | Mobile: 2x2 Grid */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-4 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-9 md:gap-12 lg:gap-16 xl:gap-20 2xl:gap-24">
          {benefits.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-2.5 sm:gap-3 2xl:gap-3.5 group shrink-0 justify-start sm:justify-center"
            >
              {/* Very Light Champagne Circular Icon Container (42-46px) */}
              <div
                className="w-[42px] h-[42px] sm:w-[44px] sm:h-[44px] 2xl:w-[46px] 2xl:h-[46px] rounded-full bg-[#F4ECE1] border border-[#EADBCC] flex items-center justify-center shrink-0 shadow-2xs group-hover:bg-[#EFE4D6] group-hover:scale-105 transition-all duration-300"
              >
                {item.icon}
              </div>

              {/* Benefit Text Label (14-15px on desktop, medium weight) */}
              <span className="font-sans text-[13.5px] sm:text-[14.5px] 2xl:text-[15.5px] font-medium text-[#241D1A] tracking-[-0.01em] whitespace-nowrap leading-tight group-hover:text-black transition-colors">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
