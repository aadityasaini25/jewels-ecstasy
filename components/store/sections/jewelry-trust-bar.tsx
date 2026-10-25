"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface TrustBenefit {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}

const TRUST_BENEFITS: TrustBenefit[] = [
  {
    id: "free-shipping",
    title: "Free Shipping",
    subtitle: "Get 100% Free Shipping",
    icon: (
      /* Coral/Red Outline Delivery Truck with Parcel */
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-[23px] h-[23px] sm:w-[25px] sm:h-[25px] text-[#D84255]"
        aria-hidden="true"
      >
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
        <path d="M15 18H9" />
        <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
        <circle cx="17" cy="18" r="2" />
        <circle cx="7" cy="18" r="2" />
        <rect x="5.5" y="8" width="5" height="5" rx="0.5" strokeWidth="1.2" />
        <path d="M8 8v5" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    id: "easy-exchange",
    title: "Easy Exchange",
    subtitle: "Exchange your old designs anytime",
    icon: (
      /* Coral/Red Outline Circular Exchange Cycle */
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-[23px] h-[23px] sm:w-[25px] sm:h-[25px] text-[#D84255]"
        aria-hidden="true"
      >
        <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
        <polyline points="21 3 21 8 16 8" />
        <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
        <polyline points="3 21 3 16 8 16" />
      </svg>
    ),
  },
  {
    id: "certified-jewellery",
    title: "Certified Jewellery",
    subtitle: "100% Certified Jewellery",
    icon: (
      /* Coral/Red Outline Scalloped Rosette Seal with Checkmark */
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-[23px] h-[23px] sm:w-[25px] sm:h-[25px] text-[#D84255]"
        aria-hidden="true"
      >
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
        <path d="m9 12 2 2 4-4" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    id: "lifetime-service",
    title: "Lifetime Product Service",
    subtitle: "Keep your jewellery in top shape",
    icon: (
      /* Coral/Red Outline Elegant Handshake */
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-[23px] h-[23px] sm:w-[25px] sm:h-[25px] text-[#D84255]"
        aria-hidden="true"
      >
        <path d="m11 17 2 2a1 1 0 1 0 3-3" />
        <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
        <path d="m21 3 1 11h-2" />
        <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
        <path d="M3 4h8" />
      </svg>
    ),
  },
  {
    id: "return-14",
    title: "14 Days Return",
    subtitle: "14 Days Hassle-Free Returns",
    icon: (
      /* Coral/Red Outline Circular Return Arrow */
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-[23px] h-[23px] sm:w-[25px] sm:h-[25px] text-[#D84255]"
        aria-hidden="true"
      >
        <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
        <polyline points="21 3 21 8 16 8" />
      </svg>
    ),
  },
];

export function JewelryTrustBar({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        "relative w-full bg-[#FCF9F5] border-y border-[#F5D2C2]/60 select-none",
        className
      )}
      aria-label="Jewellery Trust & Service Benefits"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        {/* Mobile: Exact 2x2 grid on top + 1 centered row below | Desktop: 5 balanced columns */}
        <div className="grid grid-cols-2 md:grid-cols-5">
          {/* 1. Free Shipping */}
          <div className="flex flex-col items-center justify-center text-center px-2 py-3.5 sm:py-4 border-r border-b md:border-b-0 border-[#F5D2C2]">
            <div className="mb-1">{TRUST_BENEFITS[0].icon}</div>
            <h3
              className="font-serif text-[12.5px] sm:text-[13.5px] text-[#221610] font-normal leading-tight tracking-[0.01em]"
              style={{ fontFamily: '"Playfair Display", "Cormorant Garamond", Georgia, serif' }}
            >
              {TRUST_BENEFITS[0].title}
            </h3>
            <p className="font-sans text-[10px] sm:text-[11px] text-[#73635A] font-normal mt-0.5 leading-tight">
              {TRUST_BENEFITS[0].subtitle}
            </p>
          </div>

          {/* 2. Easy Exchange */}
          <div className="flex flex-col items-center justify-center text-center px-2 py-3.5 sm:py-4 border-b md:border-b-0 md:border-r border-[#F5D2C2]">
            <div className="mb-1">{TRUST_BENEFITS[1].icon}</div>
            <h3
              className="font-serif text-[12.5px] sm:text-[13.5px] text-[#221610] font-normal leading-tight tracking-[0.01em]"
              style={{ fontFamily: '"Playfair Display", "Cormorant Garamond", Georgia, serif' }}
            >
              {TRUST_BENEFITS[1].title}
            </h3>
            <p className="font-sans text-[10px] sm:text-[11px] text-[#73635A] font-normal mt-0.5 leading-tight">
              {TRUST_BENEFITS[1].subtitle}
            </p>
          </div>

          {/* 3. Certified Jewellery */}
          <div className="flex flex-col items-center justify-center text-center px-2 py-3.5 sm:py-4 border-r md:border-b-0 border-[#F5D2C2]">
            <div className="mb-1">{TRUST_BENEFITS[2].icon}</div>
            <h3
              className="font-serif text-[12.5px] sm:text-[13.5px] text-[#221610] font-normal leading-tight tracking-[0.01em]"
              style={{ fontFamily: '"Playfair Display", "Cormorant Garamond", Georgia, serif' }}
            >
              {TRUST_BENEFITS[2].title}
            </h3>
            <p className="font-sans text-[10px] sm:text-[11px] text-[#73635A] font-normal mt-0.5 leading-tight">
              {TRUST_BENEFITS[2].subtitle}
            </p>
          </div>

          {/* 4. Lifetime Product Service */}
          <div className="flex flex-col items-center justify-center text-center px-2 py-3.5 sm:py-4 md:border-r border-[#F5D2C2]">
            <div className="mb-1">{TRUST_BENEFITS[3].icon}</div>
            <h3
              className="font-serif text-[12.5px] sm:text-[13.5px] text-[#221610] font-normal leading-tight tracking-[0.01em]"
              style={{ fontFamily: '"Playfair Display", "Cormorant Garamond", Georgia, serif' }}
            >
              {TRUST_BENEFITS[3].title}
            </h3>
            <p className="font-sans text-[10px] sm:text-[11px] text-[#73635A] font-normal mt-0.5 leading-tight">
              {TRUST_BENEFITS[3].subtitle}
            </p>
          </div>

          {/* 5. 14 Days Return (Centered on mobile spanning both columns) */}
          <div className="col-span-2 md:col-span-1 flex flex-col items-center justify-center text-center px-2 py-3 sm:py-3.5">
            <div className="mb-1">{TRUST_BENEFITS[4].icon}</div>
            <h3
              className="font-serif text-[12.5px] sm:text-[13.5px] text-[#221610] font-normal leading-tight tracking-[0.01em]"
              style={{ fontFamily: '"Playfair Display", "Cormorant Garamond", Georgia, serif' }}
            >
              {TRUST_BENEFITS[4].title}
            </h3>
            <p className="font-sans text-[10px] sm:text-[11px] text-[#73635A] font-normal mt-0.5 leading-tight">
              {TRUST_BENEFITS[4].subtitle}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
