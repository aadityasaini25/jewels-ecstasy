"use client";

import { Sparkles, Phone, ShieldCheck, MapPin } from "lucide-react";
import Link from "@/components/language/link";

export function JoyalukkasGoldRateBar() {
  return (
    <div className="w-full bg-[#800020] text-white text-[11px] py-1.5 px-4 font-sans border-b border-[#D4AF37]/30 shadow-sm z-50">
      <div className="container mx-auto flex items-center justify-between">
        {/* Left: Live Gold Rates */}
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar whitespace-nowrap text-white/90">
          <div className="flex items-center gap-1.5 font-bold text-[#D4AF37] uppercase tracking-wider text-[10px] bg-black/20 px-2 py-0.5 rounded-sm">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
            Live Gold Rates (Today)
          </div>
          <span className="text-white/80">
            22KT: <strong className="text-white font-semibold">₹7,485 / gm</strong>
          </span>
          <span className="text-[#D4AF37]/40 hidden sm:inline">|</span>
          <span className="text-white/80 hidden sm:inline">
            24KT: <strong className="text-white font-semibold">₹8,165 / gm</strong>
          </span>
          <span className="text-[#D4AF37]/40 hidden md:inline">|</span>
          <span className="text-white/80 hidden md:inline">
            Silver: <strong className="text-white font-semibold">₹102 / gm</strong>
          </span>
        </div>

        {/* Right: Hallmarking & Toll Free */}
        <div className="hidden lg:flex items-center gap-4 shrink-0 text-white/85 text-[11px]">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
            100% Certified BIS Hallmarked
          </span>
          <span className="text-[#D4AF37]/40">|</span>
          <span className="flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
            Toll-Free: 1800 212 4554
          </span>
          <span className="text-[#D4AF37]/40">|</span>
          <Link
            href="/track-order"
            className="hover:text-[#D4AF37] transition-colors"
          >
            Track Order
          </Link>
        </div>
      </div>
    </div>
  );
}
