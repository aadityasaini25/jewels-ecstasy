"use client";

import Link from "@/components/language/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface QuickCategory {
  id: string;
  name: string;
  slug: string;
  image: string;
  href: string;
}

const QUICK_CATEGORIES: QuickCategory[] = [
  {
    id: "rings",
    name: "Rings",
    slug: "rings",
    image: "/ring.webp",
    href: "/categories/rings",
  },
  {
    id: "earrings",
    name: "Earrings",
    slug: "earrings",
    image: "/earring.webp",
    href: "/categories/earrings",
  },
  {
    id: "necklaces",
    name: "Necklaces",
    slug: "necklaces",
    image: "/necklace.webp",
    href: "/categories/necklaces",
  },
  {
    id: "bracelets",
    name: "Bracelets",
    slug: "bracelets",
    image: "/bracelet.webp",
    href: "/categories/bracelets",
  },
  {
    id: "pendants",
    name: "Pendants",
    slug: "pendants",
    image: "/pendant.webp",
    href: "/categories/pendants",
  },
];

/**
 * Mobile quick-category scroll row above hero banner.
 * Redesigned into elegant squircles (rounded rectangles) with clean typography,
 * exactly matching the reference style in Image 1.
 */
export function JewelryQuickCategories({ className }: { className?: string }) {
  return (
    <nav
      aria-label="Shop by category"
      className={cn(
        "w-full bg-white select-none py-3 border-b border-[#F2ECE4]/70",
        className
      )}
    >
      <div
        className={cn(
          "flex items-start gap-3 sm:gap-4 overflow-x-auto px-4",
          "scroll-smooth snap-x snap-proximity",
          // Hide scrollbars cross-browser
          "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        )}
      >
        {QUICK_CATEGORIES.map((cat) => (
          <CategorySquircle key={cat.id} category={cat} />
        ))}
      </div>
    </nav>
  );
}

function CategorySquircle({ category }: { category: QuickCategory }) {
  return (
    <Link
      href={category.href}
      className="group flex flex-col items-center shrink-0 w-[94px] sm:w-[104px] snap-start focus:outline-none"
      aria-label={category.name}
    >
      {/* Squircle Image Viewport matching Image 1 */}
      <div className="relative w-full aspect-square rounded-[22px] sm:rounded-[24px] overflow-hidden bg-[#F5F2EC] shadow-[0_2px_8px_rgba(0,0,0,0.05)] transition-all duration-300 group-hover:shadow-md group-hover:scale-[1.02] group-active:scale-95">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(max-width: 768px) 110px, 130px"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-108"
          priority
        />
      </div>

      {/* Category Name centered underneath matching Image 1 */}
      <span className="mt-2 text-center text-[13px] sm:text-[14px] font-normal text-[#111111] group-hover:text-[#800020] tracking-tight transition-colors">
        {category.name}
      </span>
    </Link>
  );
}
