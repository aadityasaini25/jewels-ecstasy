"use client";

import Link from "@/components/language/link";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMobileMenu } from "@/stores/mobile-menu";

interface QuickCategory {
  id: string;
  name: string;
  slug: string;
  image: string;
  href: string;
  badge?: string;
}

const QUICK_CATEGORIES: QuickCategory[] = [
  {
    id: "rings",
    name: "Rings",
    slug: "rings",
    image: "/images/categories/luxury-rings.jpg",
    href: "/categories/rings",
  },
  {
    id: "earrings",
    name: "Earrings",
    slug: "earrings",
    image: "/images/categories/luxury-earrings.jpg",
    href: "/categories/earrings",
  },
  {
    id: "necklaces",
    name: "Necklaces",
    slug: "necklaces",
    image: "/images/categories/luxury-necklaces.jpg",
    href: "/categories/necklaces",
  },
  {
    id: "bracelets",
    name: "Bracelets",
    slug: "bracelets",
    image: "/images/categories/luxury-bracelets.jpg",
    href: "/categories/bracelets",
  },
  {
    id: "pendants",
    name: "Pendants",
    slug: "pendants",
    image: "/images/categories/luxury-pendants.jpg",
    href: "/categories/pendants",
  },
  {
    id: "mangalsutra",
    name: "Mangalsutra",
    slug: "mangalsutra",
    image: "/images/categories/luxury-mangalsutra.jpg",
    href: "/categories/mangalsutra",
  },
];

/**
 * Mobile quick-category scroll row above the hero banner.
 * Rebuilt with an ultra-luxury fine-jewelry atelier theme:
 * - Royal circular came medallions with dual 24K gold hairline rim
 * - Warm champagne silk gradient background with hairline gold borders
 * - Museum-grade studio photography on champagne satin
 * - Refined serif typography with subtle gold micro-accents
 */
export function JewelryQuickCategories({ className }: { className?: string }) {
  const setMobileMenuOpen = useMobileMenu((state) => state.setOpen);

  return (
    <nav
      aria-label="Shop by category"
      className={cn(
        "relative w-full select-none py-3 sm:py-3.5",
        "bg-gradient-to-b from-[#FFFDF9] via-[#FAF6F0] to-[#F5ECE0]/70",
        "border-t border-[#EADBCA]/60 border-b border-[#E2D5BE]/80",
        "shadow-[0_4px_16px_-8px_rgba(180,140,80,0.14)]",
        className
      )}
    >
      {/* Edge gradient fade masks for seamless horizontal inertia scroll */}
      <div
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-4 sm:w-6 bg-gradient-to-r from-[#FFFDF9] via-[#FFFDF9]/80 to-transparent z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-6 sm:w-8 bg-gradient-to-l from-[#FFFDF9] via-[#FFFDF9]/80 to-transparent z-10"
        aria-hidden="true"
      />

      <div
        className={cn(
          "flex items-start gap-3.5 sm:gap-5 overflow-x-auto px-4 md:justify-center",
          "scroll-smooth snap-x snap-proximity",
          // Cross-browser scrollbar hiding
          "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        )}
      >
        {QUICK_CATEGORIES.map((cat, idx) => (
          <CategoryCameo key={cat.id} category={cat} priority={idx < 4} />
        ))}

        {/* View All Atelier Medallion — Opens left-side mobile navigation menu */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="group flex flex-col items-center shrink-0 w-[72px] sm:w-[80px] snap-start focus:outline-none cursor-pointer"
          aria-label="View all jewelry categories"
        >
          <div className="relative p-[1.5px] rounded-full bg-gradient-to-tr from-[#BF953F] via-[#FCF6BA] to-[#B38728] shadow-[0_3px_10px_rgba(180,140,80,0.22)] transition-all duration-300 group-hover:shadow-[0_6px_20px_rgba(197,160,89,0.45)] group-hover:scale-105 group-active:scale-95">
            <div className="p-[2px] rounded-full bg-white">
              <div className="relative w-[64px] h-[64px] sm:w-[72px] sm:h-[72px] rounded-full flex flex-col items-center justify-center bg-gradient-to-br from-[#FAF5EC] via-[#F4E9D5] to-[#E9D9BF] text-[#7A5A1A] transition-all duration-300 group-hover:bg-[#800020] group-hover:text-[#F8EECE]">
                <Sparkles className="w-5 h-5 mb-0.5 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
                <span className="text-[9px] font-serif font-bold tracking-wider uppercase">
                  All
                </span>
                <div
                  className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-amber-400/25"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
          <span className="mt-2 text-center font-serif text-[11px] sm:text-[12px] font-medium tracking-[0.06em] uppercase text-[#241F18] group-hover:text-[#800020] transition-colors whitespace-nowrap">
            View All
          </span>
          <span
            className="mt-0.5 w-3 h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-[#C5A059] to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-x-50 group-hover:scale-x-100"
            aria-hidden="true"
          />
        </button>
      </div>
    </nav>
  );
}

function CategoryCameo({
  category,
  priority = false,
}: {
  category: QuickCategory;
  priority?: boolean;
}) {
  return (
    <Link
      href={category.href}
      className="group flex flex-col items-center shrink-0 w-[72px] sm:w-[80px] snap-start focus:outline-none"
      aria-label={category.name}
    >
      {/* Cameo Medallion with Dual Gold Bezel Rim */}
      <div className="relative p-[1.5px] rounded-full bg-gradient-to-tr from-[#BF953F] via-[#FCF6BA] to-[#B38728] shadow-[0_3px_10px_rgba(180,140,80,0.22)] transition-all duration-300 group-hover:shadow-[0_6px_20px_rgba(197,160,89,0.45)] group-hover:scale-105 group-active:scale-95">
        <div className="p-[2px] rounded-full bg-white">
          <div className="relative w-[64px] h-[64px] sm:w-[72px] sm:h-[72px] rounded-full overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#F8F2E6] to-[#ECE3D0]">
            <Image
              src={category.image}
              alt={category.name}
              fill
              sizes="(max-width: 768px) 72px, 80px"
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-115"
              priority={priority}
            />

            {/* Specular sheen / glass reflex */}
            <div
              className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/40 via-transparent to-black/10 z-10"
              aria-hidden="true"
            />

            {/* Micro gold hairline ring on inner rim */}
            <div
              className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-amber-400/25 z-10"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Category Name in refined luxury typography */}
      <span className="mt-2 text-center font-serif text-[11px] sm:text-[12px] font-medium tracking-[0.06em] uppercase text-[#241F18] group-hover:text-[#800020] transition-colors whitespace-nowrap">
        {category.name}
      </span>

      {/* Subtle luxury gold accent pip */}
      <span
        className="mt-0.5 w-3 h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-[#C5A059] to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-x-50 group-hover:scale-x-100"
        aria-hidden="true"
      />
    </Link>
  );
}
