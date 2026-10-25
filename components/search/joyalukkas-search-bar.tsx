"use client";

import { useState, useEffect, useRef, useMemo, FormEvent } from "react";
import { useRouter } from "@/hooks/use-locale-navigation";
import { AppImage as Image } from "@/components/ui/app-image";
import Link from "@/components/language/link";
import { Search, X, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SearchProductSuggestion {
  id: string;
  name: string;
  slug: string;
  href: string;
  price: number;
  priceFormatted: string;
  comparePrice?: number;
  comparePriceFormatted?: string;
  image: string;
  category?: string;
  offer?: string;
}

const STATIC_SUGGESTION_PRODUCTS: SearchProductSuggestion[] = [
  {
    id: "floral-diamond-pendant-1",
    name: "Floral Diamond Pendant",
    slug: "floral-diamond-pendant",
    href: "/products/sparkling-cosmos-14kt-diamond-earrings",
    price: 97464,
    priceFormatted: "₹97,464",
    comparePrice: 105692,
    comparePriceFormatted: "₹1,05,692",
    image: "/images/products/sparkling-cosmos-14kt-diamond-earrings.png",
    category: "pendants",
    offer: "50% Off on Making Value",
  },
  {
    id: "floral-diamond-pendant-2",
    name: "Floral Diamond Pendant",
    slug: "floral-diamond-pendant-gold",
    href: "/products/eternal-shades-14kt-diamond-necklace",
    price: 49137,
    priceFormatted: "₹49,137",
    comparePrice: 55075,
    comparePriceFormatted: "₹55,075",
    image: "/images/products/eternal-shades-14kt-diamond-necklace.png",
    category: "pendants",
    offer: "50% Off on Making Value",
  },
  {
    id: "floral-delight-pendant",
    name: "Floral Delight Pendant",
    slug: "floral-delight-pendant",
    href: "/products/glamorous-cosmos-14kt-diamond-necklace",
    price: 17962,
    priceFormatted: "₹17,962",
    comparePrice: 19958,
    comparePriceFormatted: "₹19,958",
    image: "/images/products/glamorous-cosmos-14kt-diamond-necklace.png",
    category: "pendants",
    offer: "50% Off on Making Value",
  },
  {
    id: "floral-radiance-pendant",
    name: "Floral Radiance Pendant",
    slug: "floral-radiance-pendant",
    href: "/products/swirling-shades-14kt-diamond-ring",
    price: 31895,
    priceFormatted: "₹31,895",
    comparePrice: 35439,
    comparePriceFormatted: "₹35,439",
    image: "/images/products/swirling-shades-14kt-diamond-ring.png",
    category: "pendants",
    offer: "50% Off on Making Value",
  },
  {
    id: "wild-bloom-gold-mens-ring",
    name: "Wild Bloom Gold Mens Ring",
    slug: "wild-bloom-gold-mens-ring",
    href: "/products/loved-floral-gold-diamond-ring-v2",
    price: 21866,
    priceFormatted: "₹21,866",
    comparePrice: 23579,
    comparePriceFormatted: "₹23,579",
    image: "/images/products/loved-floral-gold-diamond-ring-v2.jpg",
    category: "rings",
    offer: "50% Off on Making Value",
  },
  {
    id: "striped-halo-gold-studs",
    name: "Striped Halo Gold Studs",
    slug: "striped-halo-gold-studs",
    href: "/products/loved-pretty-swirl-diamond-studs-v2",
    price: 14680,
    priceFormatted: "₹14,680",
    comparePrice: 16369,
    comparePriceFormatted: "₹16,369",
    image: "/images/products/loved-pretty-swirl-diamond-studs-v2.jpg",
    category: "earrings",
    offer: "50% Off on Making Value",
  },
];

interface JoyalukkasSearchBarProps {
  placeholder?: string;
  initialValue?: string;
  className?: string;
  inputClassName?: string;
  variant?: "header-mobile" | "header-desktop" | "catalog";
  onSearchChange?: (val: string) => void;
  autoCloseOnSelect?: boolean;
}

export function JoyalukkasSearchBar({
  placeholder = "Search for Jewellery, Gold, Diamond...",
  initialValue = "",
  className,
  inputClassName,
  variant = "header-mobile",
  onSearchChange,
  autoCloseOnSelect = true,
}: JoyalukkasSearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialValue);
  const [isOpen, setIsOpen] = useState(false);
  const [apiProducts, setApiProducts] = useState<SearchProductSuggestion[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync external initialValue changes
  useEffect(() => {
    if (initialValue !== undefined && initialValue !== query) {
      setQuery(initialValue);
    }
  }, [initialValue]);

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Fetch live products when query changes
  useEffect(() => {
    if (!query.trim()) {
      setApiProducts([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/products?search=${encodeURIComponent(query.trim())}&limit=4&cardFieldsOnly=true`,
        );
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.data)) {
            const mapped: SearchProductSuggestion[] = data.data.map((p: any) => ({
              id: p._id || p.id,
              name: p.name || p.title,
              slug: p.slug,
              href: `/products/${p.slug}`,
              price: p.price,
              priceFormatted: new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0,
              }).format(p.price),
              comparePrice: p.comparePrice,
              comparePriceFormatted: p.comparePrice
                ? new Intl.NumberFormat("en-IN", {
                    style: "currency",
                    currency: "INR",
                    maximumFractionDigits: 0,
                  }).format(p.comparePrice)
                : undefined,
              image:
                p.images?.[0]?.url ||
                (typeof p.images?.[0] === "string" ? p.images[0] : null) ||
                "/images/products/loved-cluster-gold-diamond-ring-v2.jpg",
              category: p.category?.slug,
              offer: "50% Off on Making Value",
            }));
            setApiProducts(mapped);
          }
        }
      } catch (err) {
        // Silently fallback to static reference products
      }
    }, 220);

    return () => clearTimeout(timer);
  }, [query]);

  // Popular search items matching the screenshot
  const popularSearches = useMemo(() => {
    const q = query.trim();
    if (!q) {
      return [
        { label: "Diamond Rings in Jewellery", query: "Diamond Rings", category: "rings" },
        { label: "Gold Earrings in Women's Jewellery", query: "Gold Earrings", category: "earrings" },
        { label: "Gold Bangles in Category", query: "Gold Bangles", category: "bangles" },
        { label: "Pendants in Jewellery", query: "Pendants", category: "pendants" },
        { label: "Mangalsutra in Jewellery", query: "Mangalsutra", category: "mangalsutra" },
      ];
    }

    const capitalized = q.charAt(0).toUpperCase() + q.slice(1);
    return [
      { label: `${capitalized} in Jewellery`, query: q },
      { label: `${capitalized} in Category`, query: q },
      { label: `${capitalized} in Women's Jewellery`, query: `${q} women` },
      { label: `${capitalized} in Shop By Gender`, query: q },
      { label: `${capitalized} in Pendants`, query: `${q} pendants` },
    ];
  }, [query]);

  // Combined suggested products matching search query
  const suggestedProducts = useMemo(() => {
    const q = query.toLowerCase().trim();
    const staticMatches = STATIC_SUGGESTION_PRODUCTS.filter((p) => {
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        (p.category && p.category.toLowerCase().includes(q))
      );
    });

    const combined = [...apiProducts];
    const seen = new Set(combined.map((p) => p.slug || p.id));
    for (const item of staticMatches) {
      if (!seen.has(item.slug) && !seen.has(item.id)) {
        combined.push(item);
        seen.add(item.slug);
      }
    }
    return combined.slice(0, 4);
  }, [query, apiProducts]);

  const handleInputChange = (val: string) => {
    setQuery(val);
    onSearchChange?.(val);
    setIsOpen(true);
  };

  const handleClear = () => {
    setQuery("");
    onSearchChange?.("");
    inputRef.current?.focus();
  };

  const handleSubmit = (e?: FormEvent) => {
    if (e) e.preventDefault();
    const q = query.trim();
    if (q) {
      setIsOpen(false);
      router.push(`/products?search=${encodeURIComponent(q)}`);
    }
  };

  const handleSelectSearch = (searchItemQuery: string) => {
    setQuery(searchItemQuery);
    onSearchChange?.(searchItemQuery);
    if (autoCloseOnSelect) {
      setIsOpen(false);
    }
    router.push(`/products?search=${encodeURIComponent(searchItemQuery)}`);
  };

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      {/* Search Input Bar */}
      <form
        onSubmit={handleSubmit}
        className={cn(
          "w-full flex items-center bg-white transition-all duration-200",
          variant === "header-desktop"
            ? "h-[44px] 2xl:h-[48px] rounded-full border border-[#C5A46D] shadow-[0_2px_8px_rgba(197,164,109,0.15)] pl-3 pr-1.5 focus-within:border-[#8A1528] focus-within:ring-2 focus-within:ring-[#C5A46D]/20"
            : variant === "header-mobile"
              ? "h-[40px] rounded-md border border-[#D5CBC0] pl-2 pr-1.5 focus-within:border-[#8A1528] focus-within:ring-1 focus-within:ring-[#8A1528]"
              : "h-10 rounded-md border border-[#D5CBC0] pl-2.5 pr-2 focus-within:border-[#8A1528]",
        )}
      >
        {/* Left Clear Button 'X' when text exists */}
        {query ? (
          <button
            type="button"
            onClick={handleClear}
            className="w-7 h-7 flex items-center justify-center text-[#777] hover:text-[#8A1528] transition-colors shrink-0"
            aria-label="Clear search text"
          >
            <X className="w-4 h-4 stroke-[2]" />
          </button>
        ) : null}

        <input
          ref={inputRef}
          type="search"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder={placeholder}
          className={cn(
            "flex-1 min-w-0 bg-transparent text-xs sm:text-[13px] text-[#222222] placeholder:text-[#888888] focus:outline-none [&::-webkit-search-cancel-button]:hidden",
            !query && (variant === "header-desktop" ? "pl-2" : "pl-1"),
            inputClassName,
          )}
        />

        {/* Right Search Button */}
        <button
          type="submit"
          aria-label="Submit Search"
          className={cn(
            "flex items-center justify-center shrink-0 transition-colors cursor-pointer",
            variant === "header-desktop"
              ? "w-8 h-8 rounded-full bg-[#8A1528] text-white hover:bg-[#6E1120]"
              : "w-8 h-8 text-[#555] hover:text-[#8A1528]",
          )}
        >
          <Search className={cn("stroke-[2]", variant === "header-desktop" ? "w-3.5 h-3.5" : "w-4 h-4")} />
        </button>
      </form>

      {/* Joyalukkas Suggestions Dropdown Panel */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white rounded-md shadow-2xl border border-[#E5E0D8] overflow-hidden animate-in fade-in zoom-in-95 duration-150 text-[#222222]">
          {/* 1. Popular Searches Section */}
          <div className="pt-3 pb-1">
            <h4 className="text-[12px] font-bold text-[#1F2937] px-4 pb-1.5">
              Popular Searches
            </h4>
            <div className="divide-y divide-transparent">
              {popularSearches.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectSearch(item.query)}
                  className="w-full text-left px-4 py-2 text-[12px] sm:text-[12.5px] text-[#4B5563] hover:text-[#8A1528] hover:bg-[#FAF5EE] transition-colors flex items-center justify-between group"
                >
                  <span className="group-hover:font-medium">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="border-b border-[#EFE8DF] my-1" />

          {/* 2. Suggested Products Section */}
          <div className="pt-2 pb-3 px-3">
            <h4 className="text-[12px] font-bold text-[#1F2937] px-1 pb-2">
              Suggested Products
            </h4>

            {suggestedProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-2 sm:gap-2.5 max-h-[380px] overflow-y-auto">
                {suggestedProducts.map((product) => (
                  <Link
                    key={product.id || product.slug}
                    href={product.href}
                    onClick={() => setIsOpen(false)}
                    className="group bg-white rounded border border-[#EAE3D8] hover:border-[#8A1528] p-2 flex flex-col justify-between transition-all hover:shadow-2xs"
                  >
                    {/* Image */}
                    <div className="relative aspect-square w-full bg-[#F8F8F8] rounded overflow-hidden flex items-center justify-center p-1.5">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="120px"
                        className="object-contain transition-transform duration-200 group-hover:scale-105"
                      />
                    </div>

                    {/* Meta */}
                    <div className="mt-1.5 leading-tight">
                      {/* Price Row */}
                      <div className="flex items-baseline gap-1">
                        <span className="text-[12px] sm:text-[12.5px] font-bold text-black tracking-tight">
                          {product.priceFormatted}
                        </span>
                        {product.comparePriceFormatted && (
                          <span className="text-[10px] text-[#71717A] line-through font-normal">
                            {product.comparePriceFormatted}
                          </span>
                        )}
                      </div>

                      {/* Offer Row */}
                      <div className="flex items-center text-[9.5px] font-bold text-[#008A12] mt-0.5">
                        <span>50% Off</span>
                        <span className="font-normal text-[#1B5E20] ml-1">on Making Value</span>
                      </div>

                      {/* Product Name */}
                      <p className="text-[11px] text-[#27272A] font-normal truncate mt-0.5 group-hover:text-[#8A1528] transition-colors">
                        {product.name}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#777] py-2 px-1">No products found matching &quot;{query}&quot;.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
