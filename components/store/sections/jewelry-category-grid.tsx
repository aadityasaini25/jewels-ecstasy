import Link from "@/components/language/link";
import { AppImage } from "@/components/ui/app-image";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CategoryTile } from "@/lib/storefront/sections/category-list-style";

export interface JewelryCategoryItem {
  id: string;
  name: string;
  displayName?: string;
  slug: string;
  image: string;
  href?: string;
}

export interface JewelryCategoryGridProps {
  title?: string;
  subtitle?: string;
  locale?: string;
  categories?: CategoryTile[];
  className?: string;
}

const DEFAULT_JEWELRY_CATEGORIES: JewelryCategoryItem[] = [
  // First row: two prominent categories
  {
    id: "rings",
    name: "Rings",
    displayName: "Rings",
    slug: "rings",
    image: "/images/categories/rings.jpg",
    href: "/categories/rings",
  },
  {
    id: "earrings",
    name: "Earrings",
    displayName: "Earrings",
    slug: "earrings",
    image: "/images/categories/earrings.jpg",
    href: "/categories/earrings",
  },
  // Second row: four secondary categories
  {
    id: "pendants",
    name: "Pendants",
    displayName: "Pendants",
    slug: "pendants",
    image: "/images/categories/pendants.jpg",
    href: "/categories/pendants",
  },
  {
    id: "necklaces",
    name: "Necklaces & Chokers",
    displayName: "Necklaces",
    slug: "necklaces",
    image: "/images/categories/necklaces.jpg",
    href: "/categories/necklaces",
  },
  {
    id: "bangles",
    name: "Bangles",
    displayName: "Bracelets",
    slug: "bangles",
    image: "/images/categories/bangles.jpg",
    href: "/categories/bangles",
  },
  {
    id: "mangalsutra",
    name: "Mangalsutra",
    displayName: "Mangalsutra",
    slug: "mangalsutra",
    image: "/images/categories/mangalsutra.jpg",
    href: "/categories/mangalsutra",
  },
];

function CategoryCard({
  category,
  locale,
  heightClass,
  isLarge = false,
}: {
  category: JewelryCategoryItem;
  locale?: string;
  heightClass: string;
  isLarge?: boolean;
}) {
  const targetHref =
    category.href || (locale ? `/${locale}/categories/${category.slug}` : `/categories/${category.slug}`);

  return (
    <Link
      href={targetHref}
      className={cn(
        "group relative block w-full overflow-hidden rounded-[14px] sm:rounded-[16px] bg-[#F7F5F0] select-none border-0 shadow-none min-w-0",
        heightClass
      )}
    >
      {/* Background Photography with subtle zoom effect */}
      <AppImage
        src={category.image}
        alt={category.name}
        fill
        sizes={
          isLarge
            ? "(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 700px"
            : "(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 350px"
        }
        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        priority={isLarge}
      />

      {/* Subtle bottom gradient to enhance typography readability */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 via-black/20 to-transparent"
        aria-hidden="true"
      />

      {/* Category Text & Explore link in bottom-left */}
      <div
        className={cn(
          "absolute z-10 flex flex-col items-start leading-none",
          isLarge
            ? "left-[18px] bottom-[16px] sm:left-[30px] sm:bottom-[18px] xl:left-[36px] xl:bottom-[24px] 2xl:left-[42px] 2xl:bottom-[28px]"
            : "left-[14px] bottom-[14px] sm:left-[22px] sm:bottom-[18px] xl:left-[28px] xl:bottom-[22px] 2xl:left-[34px] 2xl:bottom-[26px]"
        )}
      >
        <span className="font-serif text-[15px] sm:text-[16px] xl:text-[18px] 2xl:text-[20px] text-white font-normal tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]">
          {category.displayName || category.name}
        </span>
        <span className="mt-1 flex items-center gap-1 text-[10px] sm:text-[10.5px] xl:text-[11.5px] 2xl:text-[12.5px] uppercase tracking-[0.1em] text-white font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]">
          EXPLORE
          <ChevronRight className="h-2.5 w-2.5 sm:h-3 sm:w-3 xl:h-3.5 xl:w-3.5 stroke-[2.5]" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export function JewelryCategoryGrid({
  title = "Shop By Categories",
  subtitle = "Find your perfect sparkle across every category",
  locale,
  categories,
  className,
}: JewelryCategoryGridProps) {
  // Map or reorder store categories into the 2 prominent + 4 secondary layout
  let items = DEFAULT_JEWELRY_CATEGORIES;

  if (categories && categories.length > 0) {
    const matched = DEFAULT_JEWELRY_CATEGORIES.map((def) => {
      const found = categories.find(
        (c) => c.slug === def.slug || c.name.toLowerCase().includes(def.slug)
      );
      if (found) {
        return {
          ...def,
          id: found.id,
          name: found.name,
          image: found.image || def.image,
          href: `/categories/${found.slug}`,
        };
      }
      return def;
    });
    items = matched;
  }

  const row1 = items.slice(0, 2);
  const row2 = items.slice(2, 6);

  return (
    <section className={cn("w-full bg-white text-[#1B1B1B] py-6 sm:py-10 lg:py-12 xl:py-14", className)}>
      <div className="mx-auto w-full max-w-[1400px] xl:max-w-[1540px] 2xl:max-w-[1680px] px-3 sm:px-4 lg:px-4 2xl:px-6">
        {/* Section Heading & Subtitle */}
        <div className="text-center mb-4 sm:mb-6 xl:mb-8">
          {/* Decorative Gold Diamond Ornament */}
          <div className="flex items-center justify-center gap-2.5 sm:gap-3.5 mb-2 sm:mb-2.5">
            <span className="w-6 sm:w-10 h-[1px] bg-[#C5A059]/40" aria-hidden="true" />
            <svg
              viewBox="0 0 24 24"
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8C6018]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 2.5 L21 9 L12 21.5 L3 9 Z" />
              <path d="M3 9 L21 9" strokeWidth="1.2" />
              <path d="M7.5 9 L12 21.5 L16.5 9" strokeWidth="1.2" />
              <path d="M7.5 9 L12 2.5 L16.5 9" strokeWidth="1.2" />
            </svg>
            <span className="w-6 sm:w-10 h-[1px] bg-[#C5A059]/40" aria-hidden="true" />
          </div>

          <h2 className="font-serif text-[19px] sm:text-[22px] md:text-[24px] xl:text-[27px] 2xl:text-[30px] font-normal tracking-[0.015em] text-[#1B1B1B] leading-tight">
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-1 sm:mt-2 text-center text-[11px] sm:text-[12px] md:text-[13px] xl:text-[14px] 2xl:text-[15px] font-normal text-[#4A4543] tracking-wide leading-normal">
              {subtitle}
            </p>
          ) : null}
        </div>

        {/* First Row: Two Large Landscape Cards */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-[15px] xl:gap-[18px] 2xl:gap-[20px] min-w-0">
          {row1.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              locale={locale}
              heightClass="h-[155px] sm:h-[260px] md:h-[290px] lg:h-[312px] xl:h-[350px] 2xl:h-[385px]"
              isLarge
            />
          ))}
        </div>

        {/* Second Row: Four Smaller Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-[15px] xl:gap-[18px] 2xl:gap-[20px] mt-2.5 sm:mt-[15px] xl:mt-[18px] 2xl:mt-[20px] min-w-0">
          {row2.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              locale={locale}
              heightClass="h-[145px] sm:h-[210px] md:h-[240px] lg:h-[266px] xl:h-[295px] 2xl:h-[325px]"
            />
          ))}
        </div>

        {/* Mobile: link to the full category list */}
        <div className="md:hidden flex justify-center mt-5">
          <Link
            href="/categories"
            className="inline-flex items-center justify-center h-[42px] px-6 rounded-md border border-[#C0263F] bg-white text-[14px] font-medium text-[#C0263F] tracking-[0.01em] transition-colors hover:bg-[#FDF1F3] active:bg-[#FBE4E8]"
          >
            View All Categories
          </Link>
        </div>
      </div>
    </section>
  );
}
