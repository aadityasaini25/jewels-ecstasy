"use client";

import { useState, useEffect, useRef, useMemo, FormEvent } from "react";
import { useRouter } from "@/hooks/use-locale-navigation";
import { AppImage as Image } from "@/components/ui/app-image";
import Link from "@/components/language/link";
import { Search, X, ArrowRight } from "lucide-react";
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

const ROTATING_PLACEHOLDERS = [
  "Search for Diamond Jewellery, Gold...",
  "Search for Solitaire Rings, Engagement Bands...",
  "Search for 22KT Gold Necklaces & Chokers...",
  "Search for Emerald & Pearl Drop Earrings...",
  "Search for Diamond Tennis Bracelets...",
  "Search for Royal Bridal Sets & Mangalsutras...",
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
  placeholder = "Search for Diamond Jewellery, Gold...",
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
  const [isFocused, setIsFocused] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [apiProducts, setApiProducts] = useState<SearchProductSuggestion[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync external initialValue changes
  useEffect(() => {
    if (initialValue !== undefined && initialValue !== query) {
      setQuery(initialValue);
    }
  }, [initialValue]);

  // Rotate placeholder gently when idle and not focused
  useEffect(() => {
    if (isFocused || query) return;
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % ROTATING_PLACEHOLDERS.length);
    }, 3400);
    return () => clearInterval(interval);
  }, [isFocused, query]);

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

  // Popular search items matching fine jewelry categories
  const popularSearches = useMemo(() => {
    const q = query.trim();
    if (!q) {
      return [
        { label: "Diamond Rings", query: "Diamond Rings" },
        { label: "Gold Earrings", query: "Gold Earrings" },
        { label: "Gold Bangles", query: "Gold Bangles" },
        { label: "Solitaire Pendants", query: "Pendants" },
        { label: "Mangalsutra", query: "Mangalsutra" },
      ];
    }

    const capitalized = q.charAt(0).toUpperCase() + q.slice(1);
    return [
      { label: `${capitalized} in Jewellery`, query: q },
      { label: `${capitalized} in Category`, query: q },
      { label: `${capitalized} in Women's Jewellery`, query: `${q} women` },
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

  const activePlaceholder = query
    ? ""
    : placeholder &&
      placeholder !== "Search for Jewellery, Gold, Diamond..." &&
      placeholder !== "Search for Diamond Jewellery, Gold..."
      ? placeholder
      : ROTATING_PLACEHOLDERS[placeholderIndex];

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      {/* Search Input Bar — Clean Crisp White Theme */}
      <form
        onSubmit={handleSubmit}
        className={cn(
          "group w-full flex items-center transition-all duration-300 relative",
          // Gentle Corner Radius matching Shop By Categories (rounded-[13px] sm:rounded-[14px])
          "rounded-[13px] sm:rounded-[14px]",
          // Clean Crisp White Fill & Neutral Refined Border (No Yellow Shade)
          "bg-white hover:bg-stone-50/60 focus-within:bg-white",
          "border border-stone-200 hover:border-stone-300 focus-within:border-stone-400",
          "focus-within:ring-2 focus-within:ring-stone-400/10",
          "shadow-[0_1px_3px_rgba(0,0,0,0.03)] focus-within:shadow-[0_4px_16px_rgba(0,0,0,0.06)]",
          variant === "header-desktop"
            ? "h-[44px] pl-3.5 pr-2"
            : variant === "header-mobile"
              ? "h-[42px] pl-3.5 pr-2"
              : "h-10 pl-3 pr-2",
        )}
      >
        {/* Left Search Icon with clean neutral tone */}
        <button
          type="submit"
          aria-label="Search"
          className="flex items-center justify-center shrink-0 mr-2 text-stone-400 group-focus-within:text-[#740D20] transition-colors cursor-pointer rounded-[8px] p-0.5"
        >
          <Search
            className={cn(
              variant === "header-desktop"
                ? "w-[17px] h-[17px] stroke-[1.8]"
                : "w-4 h-4 stroke-[1.9]",
            )}
          />
        </button>

        {/* Search Input Field */}
        <input
          ref={inputRef}
          type="search"
          value={query}
          onFocus={() => {
            setIsFocused(true);
            setIsOpen(true);
          }}
          onBlur={() => setIsFocused(false)}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder={activePlaceholder}
          className={cn(
            "flex-1 min-w-0 bg-transparent text-[13px] sm:text-[13.5px] text-[#241F18] placeholder:text-stone-400 placeholder:transition-opacity placeholder:duration-300 focus:outline-none tracking-normal font-sans [&::-webkit-search-cancel-button]:hidden",
            inputClassName,
          )}
        />

        {/* Right Controls: Clear X and Submit when query exists */}
        {query ? (
          <div className="flex items-center gap-1 shrink-0 ml-1">
            <button
              type="button"
              onClick={handleClear}
              className="w-6 h-6 rounded-[7px] flex items-center justify-center text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
              aria-label="Clear search text"
            >
              <X className="w-3.5 h-3.5 stroke-[2]" />
            </button>

            <button
              type="submit"
              aria-label="Submit Search"
              className="w-7 h-7 flex items-center justify-center rounded-[9px] bg-[#740D20] text-white hover:bg-[#5E0A1A] shadow-xs active:scale-95 transition-all cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.2]" />
            </button>
          </div>
        ) : null}
      </form>

      {/* Suggestions Dropdown Panel — Crisp White Theme (No Star Icon) */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-2 z-50 bg-white rounded-[16px] shadow-[0_16px_40px_rgba(0,0,0,0.08)] border border-stone-200/90 overflow-hidden animate-in fade-in zoom-in-95 duration-150 text-[#222222]">
          {/* 1. Quick Popular Searches Chips (Star icon removed) */}
          <div className="pt-3 pb-2 px-4">
            <div className="flex items-center justify-between pb-2">
              <h4 className="text-[10.5px] font-serif font-bold tracking-widest uppercase text-stone-500">
                Popular Searches
              </h4>
              <span className="text-[10px] text-stone-400">Trending</span>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {popularSearches.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectSearch(item.query)}
                  className="px-2.5 py-1 rounded-[8px] text-[11.5px] bg-stone-50 hover:bg-[#740D20] text-stone-700 hover:text-white border border-stone-200/90 transition-all duration-150 font-sans cursor-pointer hover:shadow-2xs active:scale-95"
                >
                  {item.label || item.query}
                </button>
              ))}
            </div>
          </div>

          {/* Clean Divider */}
          <div className="border-b border-stone-100 mx-4" />

          {/* 2. Suggested Products Section */}
          <div className="pt-2 pb-3 px-3 sm:px-4">
            <h4 className="text-[10.5px] font-serif font-bold tracking-widest uppercase text-stone-500 px-1 pb-2">
              Suggested Pieces
            </h4>

            {suggestedProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-2 sm:gap-2.5 max-h-[360px] overflow-y-auto pr-0.5">
                {suggestedProducts.map((product) => (
                  <Link
                    key={product.id || product.slug}
                    href={product.href}
                    onClick={() => setIsOpen(false)}
                    className="group bg-white hover:bg-stone-50/50 rounded-xl border border-stone-200/80 hover:border-stone-300 p-2 flex flex-col justify-between transition-all hover:shadow-2xs"
                  >
                    {/* Image */}
                    <div className="relative aspect-square w-full bg-white rounded-lg overflow-hidden flex items-center justify-center p-1.5 border border-stone-100">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="120px"
                        className="object-contain transition-transform duration-300 group-hover:scale-108"
                      />
                    </div>

                    {/* Meta */}
                    <div className="mt-1.5 leading-tight">
                      {/* Price Row */}
                      <div className="flex items-baseline gap-1">
                        <span className="text-[12px] sm:text-[12.5px] font-bold text-stone-900 tracking-tight">
                          {product.priceFormatted}
                        </span>
                        {product.comparePriceFormatted && (
                          <span className="text-[10px] text-stone-400 line-through font-normal">
                            {product.comparePriceFormatted}
                          </span>
                        )}
                      </div>

                      {/* Offer Row */}
                      <div className="flex items-center text-[9.5px] font-semibold text-emerald-700 mt-0.5">
                        <span>50% Off</span>
                        <span className="font-normal text-emerald-600 ml-1">on Making</span>
                      </div>

                      {/* Product Name */}
                      <p className="text-[11px] text-stone-700 font-normal truncate mt-0.5 group-hover:text-[#740D20] transition-colors">
                        {product.name}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-xs text-stone-500 py-2 px-1">
                No products found matching &quot;{query}&quot;.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
