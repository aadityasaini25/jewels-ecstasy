"use client";

import Link from "@/components/language/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface QuickCategory {
  id: string;
  name: string;
  /** Multi-line label — use \n to break across lines cleanly */
  label: string;
  slug: string;
  image: string;
  href: string;
  isSpecial?: boolean;
}

const QUICK_CATEGORIES: QuickCategory[] = [
  {
    id: "navratri-collection",
    name: "Navratri Collection",
    label: "Navratri\nCollection",
    slug: "navratri-collection",
    image: "/images/categories/jewellery-sets.jpg",
    href: "/categories/bangles",
    isSpecial: true,
  },
  {
    id: "bangles",
    name: "Bangles",
    label: "Bangles",
    slug: "bangles",
    image: "/images/categories/bangles.jpg",
    href: "/categories/bangles",
  },
  {
    id: "light-weight",
    name: "Lightweight Jewellery",
    label: "Lightweight\nJewellery",
    slug: "light-weight",
    image: "/images/categories/pendants.jpg",
    href: "/categories/pendants",
  },
  {
    id: "new-arrivals",
    name: "New Arrivals",
    label: "New\nArrivals",
    slug: "new-arrivals",
    image: "/images/categories/earrings.jpg",
    href: "/categories/earrings",
    isSpecial: true,
  },
  {
    id: "womens-collections",
    name: "Women's Collection",
    label: "Women's\nCollection",
    slug: "womens-collections",
    image: "/images/categories/necklaces.jpg",
    href: "/categories/necklaces",
  },
  {
    id: "rings",
    name: "Rings",
    label: "Rings",
    slug: "rings",
    image: "/images/categories/rings.jpg",
    href: "/categories/rings",
  },
  {
    id: "mangalsutra",
    name: "Mangalsutra",
    label: "Mangalsutra",
    slug: "mangalsutra",
    image: "/images/categories/mangalsutra.jpg",
    href: "/categories/mangalsutra",
  },
];

/**
 * Joyalukkas-style luxury quick-category circular scroll row.
 * Rendered above the hero banner on mobile screens.
 * Features a refined emerald & champagne gold bezel halo, uniform baseline typography,
 * and smooth horizontal scrolling.
 */
export function JewelryQuickCategories({ className }: { className?: string }) {
  return (
    <nav
      aria-label="Shop by category"
      className={cn(
        "w-full bg-gradient-to-b from-[#FDFCF9] via-white to-[#FBF9F5] border-b border-[#EDE6DC]/85 select-none shadow-[inset_0_-1px_3px_rgba(0,0,0,0.015)]",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-start gap-2.5 sm:gap-3 overflow-x-auto py-2.5 px-3 sm:px-4",
          "scroll-smooth snap-x snap-proximity",
          // Hide scrollbars cross-browser
          "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        )}
      >
        {QUICK_CATEGORIES.map((cat) => (
          <CategoryPill key={cat.id} category={cat} />
        ))}
      </div>
    </nav>
  );
}

function CategoryPill({ category }: { category: QuickCategory }) {
  const lines = category.label.split("\n");
  return (
    <Link
      href={category.href}
      className="group flex flex-col items-center gap-1.5 shrink-0 w-[74px] sm:w-[78px] snap-start focus:outline-none"
      aria-label={category.name}
    >
      {/* Outer Halo Ring: Emerald with subtle Champagne Gold accent */}
      <span
        className={cn(
          "relative p-[2px] rounded-full transition-all duration-300 ease-out",
          "group-hover:scale-105 group-active:scale-95",
          category.isSpecial
            ? "bg-gradient-to-tr from-[#1C4B3A] via-[#C89B48] to-[#1C4B3A] shadow-[0_2px_8px_rgba(200,155,72,0.25)] group-hover:shadow-[0_4px_12px_rgba(200,155,72,0.4)]"
            : "bg-gradient-to-tr from-[#1C4B3A] via-[#245D48] to-[#9E824C] shadow-[0_2px_6px_rgba(28,75,58,0.14)] group-hover:shadow-[0_4px_12px_rgba(28,75,58,0.25)]",
        )}
        aria-hidden="true"
      >
        {/* Inner white separator ring for breathing room */}
        <span className="block rounded-full p-[1.5px] bg-white">
          {/* Circular Image Viewport */}
          <span className="relative block w-[56px] h-[56px] sm:w-[60px] sm:h-[60px] rounded-full overflow-hidden bg-[#F7F3EE]">
            <Image
              src={category.image}
              alt={category.name}
              fill
              sizes="60px"
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-110"
            />
          </span>
        </span>
      </span>

      {/* Label with unified vertical alignment container */}
      <span className="w-full h-[28px] flex items-center justify-center text-center px-0.5">
        <span className="text-[11px] font-medium leading-[1.2] text-[#2B2724] group-hover:text-[#1C4B3A] tracking-[-0.01em] transition-colors duration-200">
          {lines.map((line, i) => (
            <span key={i} className="block whitespace-nowrap">
              {line}
            </span>
          ))}
        </span>
      </span>
    </Link>
  );
}

