"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Link from "@/components/language/link";
import { AppImage as Image } from "@/components/ui/app-image";
import {
  Search,
  SlidersHorizontal,
  X,
  Check,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Tag,
  Sparkles,
  ArrowUpDown,
  RotateCcw,
  Gem,
} from "lucide-react";
import { JewelryWishlistHeart } from "@/components/store/sections/jewelry-wishlist-heart";
import { cn } from "@/lib/utils";
import type { Locale } from "@/config/i18n.config";
import type { CatalogUrlFilters } from "@/lib/storefront/catalog-product";

export interface CatalogCategory {
  id: string;
  name: string;
  slug: string;
  image?: string;
  count?: number;
}

export interface CatalogProduct {
  id: string;
  name: string;
  slug: string;
  href: string;
  price: number;
  priceFormatted: string;
  comparePrice?: number;
  comparePriceFormatted?: string;
  image: string;
  category: string;
  categoryName?: string;
  badge?: "New" | "Best Seller" | "Ready to Ship" | string;
  hasTryOn?: boolean;
  offer?: string;
  purity?: "22KT" | "18KT" | "14KT" | "24KT" | "950" | string;
  metal?: "Gold" | "Diamond" | "Platinum" | "Rose Gold" | string;
  metalColor?: "Yellow" | "Rose" | "White" | string;
  jewelleryType?: "Diamond Jewellery" | "Gold Jewellery" | "Platinum Jewellery" | string;
  style?: string;
  occasion?: string;
  gender?: "Women" | "Men" | "Unisex" | "Kids" | string;
  /** ms since epoch, for "Newest" sorting. */
  createdAt?: number;
}

// Client Revised Categories & Subproducts from PDF
export const PDF_CATEGORY_SUBPRODUCTS: Record<string, string[]> = {
  rings: [
    "Engagement Rings",
    "Solitaire Rings",
    "Wedding Rings",
    "Men's Rings",
    "Ladies Rings",
  ],
  necklaces: [
    "Chain Necklaces",
    "Pendent Necklaces",
    "Tennis Necklaces",
  ],
  earrings: [
    "Stud Earrings",
    "Hoop Earrings",
    "Drop & Dangle Earrings",
    "Ear Cuffs & Climbers",
  ],
  bracelets: [
    "Tennis Bracelets",
    "Fashion Bracelets",
  ],
  pendants: [
    "Solitaire Pendants",
    "Hearts & love Pendants",
    "Religious Symbol Pendants",
    "Initial Pendants",
  ],
};

/* ==========================================================================
   JEWELS ECSTASY PRODUCT CATALOG
   ========================================================================== */
const STYLE_KEYWORDS: Record<string, string[]> = {
  engagement: ["engagement"],
  solitaire: ["solitaire"],
  wedding: ["wedding", "band"],
  mens: ["men", "gents"],
  ladies: ["ladies", "women"],
  chain: ["chain"],
  pendent: ["pendant", "pendent"],
  tennis: ["tennis"],
  studs: ["stud"],
  hoop: ["hoop", "huggie"],
  drops: ["drop", "dangle"],
  cuffs: ["cuff", "climber"],
  fashion: ["fashion"],
  heart: ["heart", "love"],
  religious: ["religious", "om ", "ganesh", "god"],
  initial: ["initial", "letter"],
};

const METAL_CATEGORY_TYPES: Record<string, string> = {
  "gold-jewellery": "Gold Jewellery",
  "diamond-jewellery": "Diamond Jewellery",
  "platinum-jewellery": "Platinum Jewellery",
  platinum: "Platinum Jewellery",
};

const titleCase = (v: string) => v.replace(/[-_]+/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());

function productText(p: CatalogProduct): string {
  return [p.name, p.categoryName, p.category, p.style, p.metal, p.metalColor, p.purity, p.jewelleryType, p.occasion]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function matchesStyle(p: CatalogProduct, style: string): boolean {
  const key = style.toLowerCase();
  const words = STYLE_KEYWORDS[key] || [key.replace(/[-_]+/g, " ")];
  const text = ` ${productText(p)} `;
  return words.some((w) => text.includes(w));
}

function matchesMetal(p: CatalogProduct, metal: string): boolean {
  const m = metal.toLowerCase();
  if (m.includes("platinum")) {
    return p.jewelleryType === "Platinum Jewellery" || /platinum/i.test(p.metal || "") || p.purity === "950";
  }
  const colour = m.includes("rose") ? "Rose" : m.includes("white") ? "White" : m.includes("yellow") ? "Yellow" : "";
  if (colour) return p.metalColor === colour || productText(p).includes(colour.toLowerCase());
  return productText(p).includes(m.replace(/[-_]+/g, " "));
}

function matchesGender(p: CatalogProduct, gender: string): boolean {
  const g = gender.toLowerCase();
  const text = ` ${productText(p)} `;
  if (/^(men|male|gents|him)/.test(g)) {
    return /^(men|male|unisex)/i.test(p.gender || "") || / (men|men's|mens|gents)\b/.test(text);
  }
  if (/^(women|female|ladies|her)/.test(g)) {
    return /^(women|female|unisex)/i.test(p.gender || "") || /(women|ladies)/.test(text);
  }
  if (/^kid/.test(g)) return /^kid/i.test(p.gender || "") || /kid/.test(text);
  return true;
}

interface JewelryCategoryCatalogProps {
  locale: Locale;
  initialCategories?: CatalogCategory[];
  initialProducts?: CatalogProduct[];
  activeCategorySlug?: string;
  initialSearchQuery?: string;
  title?: string;
  /** Refinements from the page URL (menu links). */
  urlFilters?: CatalogUrlFilters;
}

export function JewelryCategoryCatalog({
  locale,
  initialCategories = [],
  initialProducts = [],
  activeCategorySlug = "all",
  initialSearchQuery = "",
  title,
  urlFilters,
}: JewelryCategoryCatalogProps) {
  // Normalize slug: e.g. "mangalsutras" -> "mangalsutra"
  const normalizedActiveSlug = useMemo(() => {
    const s = (activeCategorySlug || "all").toLowerCase();
    if (s === "mangalsutras") return "mangalsutra";
    return s;
  }, [activeCategorySlug]);

  // Database products only. Facets come from the product's own attributes
  // (lib/storefront/catalog-product.ts); search narrows the list here.
  const searchTerms = useMemo(
    () => initialSearchQuery.toLowerCase().split(/\s+/).map((t) => t.trim()).filter(Boolean),
    [initialSearchQuery],
  );
  const allProducts = useMemo(() => {
    if (searchTerms.length === 0) return initialProducts;
    return initialProducts.filter((p) => {
      const text = productText(p);
      return searchTerms.every(
        (term) => text.includes(term) || (term.length > 3 && term.endsWith("s") && text.includes(term.slice(0, -1))),
      );
    });
  }, [initialProducts, searchTerms]);

  // ---------------- FILTER STATES ----------------
  const [selectedJewelleryTypes, setSelectedJewelleryTypes] = useState<string[]>([]);
  const [selectedProductTypes, setSelectedProductTypes] = useState<string[]>([]);
  const [selectedPurities, setSelectedPurities] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>([]);
  // Top of the price filter: the dearest product (rounded up to ₹50,000),
  // at least ₹5,00,000 — so no product is ever filtered out by default.
  const priceCeiling = useMemo(() => {
    const top = initialProducts.reduce((max, p) => Math.max(max, p.price || 0), 0);
    return Math.max(500000, Math.ceil(top / 50000) * 50000);
  }, [initialProducts]);
  const [priceRange, setPriceRange] = useState<[number, number]>(() => [
    Math.min(urlFilters?.minPrice ?? 0, priceCeiling),
    Math.min(urlFilters?.maxPrice ?? priceCeiling, priceCeiling),
  ]);
  // Menu-link refinements; each shows as a removable chip.
  const [urlStyle, setUrlStyle] = useState(urlFilters?.style || "");
  const [urlMetal, setUrlMetal] = useState(urlFilters?.metal || "");
  const [urlGender, setUrlGender] = useState(urlFilters?.gender || "");
  const [onlyOffers, setOnlyOffers] = useState(Boolean(urlFilters?.offers));

  // Accordion open/close states
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    jewelleryType: true,
    productType: true,
    price: true,
    metalPurity: true,
    metalColour: true,
    shopByStyle: true,
    occasion: true,
  });

  const toggleSection = (sec: string) => {
    setOpenSections((prev) => ({ ...prev, [sec]: !prev[sec] }));
  };

  // Sort state
  const [sortBy, setSortBy] = useState<"popular" | "price_asc" | "price_desc" | "newest">(
    urlFilters?.sort === "newest" ? "newest" : "popular",
  );
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);
  const sortDropdownRef = useRef<HTMLDivElement>(null);

  // Mobile drawer state
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [isMobileSortOpen, setIsMobileSortOpen] = useState(false);

  // Style see more state
  const [showAllStyles, setShowAllStyles] = useState(false);

  // Close sort dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(e.target as Node)) {
        setIsSortDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter products relevant to the current category context strictly by category slug
  const baseCategoryProducts = useMemo(() => {
    if (!normalizedActiveSlug || normalizedActiveSlug === "all") {
      return allProducts;
    }
    const metalType = METAL_CATEGORY_TYPES[normalizedActiveSlug];
    return allProducts.filter((p) => {
      const cat = (p.category || "").toLowerCase();
      if (normalizedActiveSlug === "bangles-bracelets") {
        return cat === "bangles" || cat === "bracelets";
      }
      return cat === normalizedActiveSlug || (metalType !== undefined && p.jewelleryType === metalType);
    });
  }, [allProducts, normalizedActiveSlug]);

  const currentCategorySubproducts = useMemo(() => {
    return PDF_CATEGORY_SUBPRODUCTS[normalizedActiveSlug] || [];
  }, [normalizedActiveSlug]);

  // Compute live counts for filter checkboxes
  const filterCounts = useMemo(() => {
    // Count only what this page lists — never fall back to the whole store,
    // or an empty category would advertise other categories' products.
    const list = baseCategoryProducts;
    const jType: Record<string, number> = { "Diamond Jewellery": 0, "Gold Jewellery": 0, "Platinum Jewellery": 0 };
    const pType: Record<string, number> = { Rings: 0, Necklaces: 0, Earrings: 0, Bracelets: 0, Pendants: 0, Mangalsutra: 0 };
    const purity: Record<string, number> = { "14KT": 0, "18KT": 0, "22KT": 0, "24KT": 0, "950": 0 };
    const styles: Record<string, number> = {};
    const occasions: Record<string, number> = { Everyday: 0, Festive: 0, "Bridal & Wedding": 0, Gifting: 0 };

    if (currentCategorySubproducts.length > 0) {
      for (const sp of currentCategorySubproducts) {
        styles[sp] = 0;
      }
    } else {
      styles.Dailywear = 0;
      styles["Double Row Chain"] = 0;
      styles.Fancy = 0;
      styles.Necklace = 0;
      styles.Patla = 0;
      styles.Solitaire = 0;
    }

    for (const p of list) {
      if (p.jewelleryType && jType[p.jewelleryType] !== undefined) jType[p.jewelleryType]++;

      const c = (p.category || "").toLowerCase();
      const nm = p.name.toLowerCase();
      if (c === "rings" || (nm.includes("ring") && !nm.includes("earring"))) pType.Rings++;
      else if (c === "necklaces" || (nm.includes("necklace") && !nm.includes("mangalsutra"))) pType.Necklaces++;
      else if (c === "earrings" || nm.includes("earring") || nm.includes("stud")) pType.Earrings++;
      else if (c === "bracelets" || c.includes("bangle") || nm.includes("bracelet")) pType.Bracelets++;
      else if (c === "pendants" || nm.includes("pendant")) pType.Pendants++;
      else if (c === "mangalsutra" || nm.includes("mangalsutra")) pType.Mangalsutra++;

      if (p.purity && purity[p.purity] !== undefined) purity[p.purity]++;
      if (p.style) {
        styles[p.style] = (styles[p.style] || 0) + 1;
      }
      if (p.occasion && occasions[p.occasion] !== undefined) occasions[p.occasion]++;
    }

    return { jType, pType, purity, styles, occasions };
  }, [baseCategoryProducts, allProducts, currentCategorySubproducts]);

  // Apply all active filters and sort
  const filteredProducts = useMemo(() => {
    let result = (!normalizedActiveSlug || normalizedActiveSlug === "all") ? [...allProducts] : [...baseCategoryProducts];

    // 1. Jewellery Type
    if (selectedJewelleryTypes.length > 0) {
      result = result.filter((p) => p.jewelleryType && selectedJewelleryTypes.includes(p.jewelleryType));
    }

    // 2. Product Type
    if (selectedProductTypes.length > 0) {
      result = result.filter((p) => {
        return selectedProductTypes.some((pt) => {
          const c = (p.category || "").toLowerCase();
          const nm = p.name.toLowerCase();
          if (pt === "Rings") return c === "rings" || (nm.includes("ring") && !nm.includes("earring"));
          if (pt === "Necklaces") return c === "necklaces" || (nm.includes("necklace") && !nm.includes("mangalsutra"));
          if (pt === "Earrings") return c === "earrings" || nm.includes("earring") || nm.includes("stud");
          if (pt === "Bracelets") return c === "bracelets" || c.includes("bangle") || nm.includes("bracelet");
          if (pt === "Pendants") return c === "pendants" || nm.includes("pendant");
          if (pt === "Mangalsutra") return c === "mangalsutra" || nm.includes("mangalsutra");
          return false;
        });
      });
    }

    // 3. Price Range
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // 4. Metal Purity
    if (selectedPurities.length > 0) {
      result = result.filter((p) => p.purity && selectedPurities.includes(p.purity));
    }

    // 5. Metal Colour
    if (selectedColors.length > 0) {
      result = result.filter((p) => p.metalColor && selectedColors.includes(p.metalColor));
    }

    // 6. Shop By Style / Sub Product
    if (selectedStyles.length > 0) {
      result = result.filter((p) => {
        if (!p.style) return false;
        return selectedStyles.some((st) => {
          if (p.style?.toLowerCase() === st.toLowerCase()) return true;
          const keyword = st.toLowerCase().replace(/ rings| necklaces| earrings| bracelets| pendants/g, "").trim();
          return p.style?.toLowerCase().includes(keyword) || p.name.toLowerCase().includes(keyword);
        });
      });
    }

    // 7. Occasion
    if (selectedOccasions.length > 0) {
      result = result.filter((p) => p.occasion && selectedOccasions.includes(p.occasion));
    }

    // 8. Menu-link refinements (style / metal / gender / offers)
    if (urlStyle) result = result.filter((p) => matchesStyle(p, urlStyle));
    if (urlMetal) result = result.filter((p) => matchesMetal(p, urlMetal));
    if (urlGender) result = result.filter((p) => matchesGender(p, urlGender));
    if (onlyOffers) result = result.filter((p) => typeof p.comparePrice === "number" && p.comparePrice > p.price);

    // Sorting
    if (sortBy === "price_asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price_desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "newest") {
      result.sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
    }

    return result;
  }, [
    baseCategoryProducts,
    allProducts,
    selectedJewelleryTypes,
    selectedProductTypes,
    priceRange,
    selectedPurities,
    selectedColors,
    selectedStyles,
    selectedOccasions,
    sortBy,
    urlStyle,
    urlMetal,
    urlGender,
    onlyOffers,
  ]);

  const hasActiveFilters =
    Boolean(urlStyle || urlMetal || urlGender || onlyOffers) ||
    selectedJewelleryTypes.length > 0 ||
    selectedProductTypes.length > 0 ||
    selectedPurities.length > 0 ||
    selectedColors.length > 0 ||
    selectedStyles.length > 0 ||
    selectedOccasions.length > 0 ||
    priceRange[0] > 0 ||
    priceRange[1] < priceCeiling;

  const clearAllFilters = () => {
    setUrlStyle("");
    setUrlMetal("");
    setUrlGender("");
    setOnlyOffers(false);
    setSelectedJewelleryTypes([]);
    setSelectedProductTypes([]);
    setSelectedPurities([]);
    setSelectedColors([]);
    setSelectedStyles([]);
    setSelectedOccasions([]);
    setPriceRange([0, priceCeiling]);
  };

  const activeCategoryTitle = useMemo(() => {
    if (title) return title;
    if (normalizedActiveSlug === "rings") return "Rings";
    if (normalizedActiveSlug === "necklaces") return "Necklaces";
    if (normalizedActiveSlug === "earrings") return "Earrings";
    if (normalizedActiveSlug === "bracelets" || normalizedActiveSlug === "bangles-bracelets" || normalizedActiveSlug === "bangles") return "Bracelets";
    if (normalizedActiveSlug === "pendants") return "Pendants";
    if (normalizedActiveSlug === "mangalsutra") return "Mangalsutras";
    if (normalizedActiveSlug === "diamond-jewellery") return "Diamond Jewellery";
    if (normalizedActiveSlug === "gold-jewellery") return "Gold Jewellery";
    if (normalizedActiveSlug === "platinum") return "Platinum Collection";
    return "Jewellery Designs";
  }, [normalizedActiveSlug, title]);

  const displayTitle = title || activeCategoryTitle;

  // Available styles to display: dynamic based on category or default
  const styleFilterList = useMemo(() => {
    if (currentCategorySubproducts.length > 0) {
      return currentCategorySubproducts.map((sub) => ({
        label: sub,
        count: filterCounts.styles[sub] !== undefined ? filterCounts.styles[sub] : (baseCategoryProducts.length > 0 ? 1 : 0),
      }));
    }
    const standard = [
      { label: "Dailywear", count: filterCounts.styles.Dailywear ?? 0 },
      { label: "Double Row Chain", count: filterCounts.styles["Double Row Chain"] ?? 0 },
      { label: "Fancy", count: filterCounts.styles.Fancy ?? 0 },
      { label: "Necklace", count: filterCounts.styles.Necklace ?? 0 },
      { label: "Patla", count: filterCounts.styles.Patla ?? 0 },
      ...(showAllStyles
        ? [
            { label: "Solitaire", count: filterCounts.styles.Solitaire ?? 0 },
            { label: "Traditional", count: filterCounts.styles.Traditional ?? 0 },
          ]
        : []),
    ];
    return standard;
  }, [currentCategorySubproducts, filterCounts.styles, baseCategoryProducts.length, showAllStyles]);

  // RENDER FILTER ACCORDION SECTIONS
  const renderFilterSections = () => (
    <div className="space-y-0 divide-y divide-[#EFEFEF] text-[13px] text-[#222222]">
      {/* 1. Jewellery Type */}
      <div className="py-4">
        <button
          type="button"
          onClick={() => toggleSection("jewelleryType")}
          className="w-full flex items-center justify-between font-bold text-[#111111] text-[13.5px] cursor-pointer"
        >
          <span>Jewellery Type</span>
          {openSections.jewelleryType ? (
            <ChevronUp className="w-4 h-4 text-[#666666]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#666666]" />
          )}
        </button>
        {openSections.jewelleryType && (
          <div className="mt-3 space-y-2.5">
            {[
              { label: "Diamond Jewellery", count: filterCounts.jType["Diamond Jewellery"] ?? 0 },
              { label: "Gold Jewellery", count: filterCounts.jType["Gold Jewellery"] ?? 0 },
              { label: "Platinum Jewellery", count: filterCounts.jType["Platinum Jewellery"] ?? 0 },
            ].map(({ label, count }) => {
              const checked = selectedJewelleryTypes.includes(label);
              return (
                <label key={label} className="flex items-center gap-2.5 cursor-pointer text-[#444444] hover:text-black">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => {
                      if (e.target.checked) setSelectedJewelleryTypes([...selectedJewelleryTypes, label]);
                      else setSelectedJewelleryTypes(selectedJewelleryTypes.filter((x) => x !== label));
                    }}
                    className="w-4 h-4 rounded-xs border-gray-300 text-[#740D20] focus:ring-[#740D20] accent-[#740D20]"
                  />
                  <span className="text-[12.5px]">
                    {label} <span className="text-[#888888]">({count})</span>
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* 2. Product Type */}
      <div className="py-4">
        <button
          type="button"
          onClick={() => toggleSection("productType")}
          className="w-full flex items-center justify-between font-bold text-[#111111] text-[13.5px] cursor-pointer"
        >
          <span>Product Type</span>
          {openSections.productType ? (
            <ChevronUp className="w-4 h-4 text-[#666666]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#666666]" />
          )}
        </button>
        {openSections.productType && (
          <div className="mt-3 space-y-2.5">
            {[
              { label: "Rings", count: filterCounts.pType.Rings ?? 0 },
              { label: "Necklaces", count: filterCounts.pType.Necklaces ?? 0 },
              { label: "Earrings", count: filterCounts.pType.Earrings ?? 0 },
              { label: "Bracelets", count: filterCounts.pType.Bracelets ?? 0 },
              { label: "Pendants", count: filterCounts.pType.Pendants ?? 0 },
            ].map(({ label, count }) => {
              const checked = selectedProductTypes.includes(label);
              return (
                <label key={label} className="flex items-center gap-2.5 cursor-pointer text-[#444444] hover:text-black">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => {
                      if (e.target.checked) setSelectedProductTypes([...selectedProductTypes, label]);
                      else setSelectedProductTypes(selectedProductTypes.filter((x) => x !== label));
                    }}
                    className="w-4 h-4 rounded-xs border-gray-300 text-[#740D20] focus:ring-[#740D20] accent-[#740D20]"
                  />
                  <span className="text-[12.5px]">
                    {label} <span className="text-[#888888]">({count})</span>
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. Price (Interactive Range Slider with 2 Knobs & Values) */}
      <div className="py-4">
        <button
          type="button"
          onClick={() => toggleSection("price")}
          className="w-full flex items-center justify-between font-bold text-[#111111] text-[13.5px] cursor-pointer"
        >
          <span>Price</span>
          {openSections.price ? (
            <ChevronUp className="w-4 h-4 text-[#666666]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#666666]" />
          )}
        </button>
        {openSections.price && (
          <div className="mt-3 space-y-3">
            {/* Visual Slider Bar */}
            <div className="relative pt-2 pb-1">
              <input
                type="range"
                min={20000}
                max={priceCeiling}
                step={5000}
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                className="w-full accent-black cursor-pointer h-1.5 bg-[#111111] rounded-lg appearance-none"
              />
            </div>
            {/* Price input boxes */}
            <div className="flex items-center justify-between gap-3 text-xs">
              <div className="flex-1 py-1.5 px-3 border border-[#E0E0E0] rounded-sm bg-white text-[#222222] font-medium text-center">
                ₹ {priceRange[0].toLocaleString("en-IN")}
              </div>
              <div className="flex-1 py-1.5 px-3 border border-[#E0E0E0] rounded-sm bg-white text-[#222222] font-medium text-center">
                ₹ {priceRange[1].toLocaleString("en-IN")}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 4. Metal Purity */}
      <div className="py-4">
        <button
          type="button"
          onClick={() => toggleSection("metalPurity")}
          className="w-full flex items-center justify-between font-bold text-[#111111] text-[13.5px] cursor-pointer"
        >
          <span>Metal Purity</span>
          {openSections.metalPurity ? (
            <ChevronUp className="w-4 h-4 text-[#666666]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#666666]" />
          )}
        </button>
        {openSections.metalPurity && (
          <div className="mt-3 space-y-2.5">
            {[
              { label: "14KT", count: filterCounts.purity["14KT"] ?? 0 },
              { label: "18KT", count: filterCounts.purity["18KT"] ?? 0 },
              { label: "22KT", count: filterCounts.purity["22KT"] ?? 0 },
              { label: "24KT", count: filterCounts.purity["24KT"] ?? 0 },
            ].map(({ label, count }) => {
              const checked = selectedPurities.includes(label);
              return (
                <label key={label} className="flex items-center gap-2.5 cursor-pointer text-[#444444] hover:text-black">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => {
                      if (e.target.checked) setSelectedPurities([...selectedPurities, label]);
                      else setSelectedPurities(selectedPurities.filter((x) => x !== label));
                    }}
                    className="w-4 h-4 rounded-xs border-gray-300 text-[#740D20] focus:ring-[#740D20] accent-[#740D20]"
                  />
                  <span className="text-[12.5px]">
                    {label} <span className="text-[#888888]">({count})</span>
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* 5. Metal Colour (Circular Color Swatches) */}
      <div className="py-4">
        <button
          type="button"
          onClick={() => toggleSection("metalColour")}
          className="w-full flex items-center justify-between font-bold text-[#111111] text-[13.5px] cursor-pointer"
        >
          <span>Metal Colour</span>
          {openSections.metalColour ? (
            <ChevronUp className="w-4 h-4 text-[#666666]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#666666]" />
          )}
        </button>
        {openSections.metalColour && (
          <div className="mt-3 flex items-center gap-5">
            {[
              { label: "Rose", color: "#E8B5A7", border: "#D49E8F" },
              { label: "Yellow", color: "#F1D67B", border: "#D8BC64" },
              { label: "White", color: "#EAEAEA", border: "#CCCCCC" },
            ].map(({ label, color, border }) => {
              const isSelected = selectedColors.includes(label);
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    if (isSelected) setSelectedColors(selectedColors.filter((x) => x !== label));
                    else setSelectedColors([...selectedColors, label]);
                  }}
                  className="flex flex-col items-center gap-1.5 group cursor-pointer focus:outline-none"
                >
                  <div
                    className={cn(
                      "w-7 h-7 rounded-full flex items-center justify-center transition-all shadow-2xs",
                      isSelected ? "ring-2 ring-black ring-offset-2 scale-105" : "border"
                    )}
                    style={{ backgroundColor: color, borderColor: border }}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 text-black stroke-[3]" />}
                  </div>
                  <span className={cn("text-[11.5px]", isSelected ? "font-bold text-black" : "text-[#666666]")}>
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 6. Sub Products / Shop By Style */}
      <div className="py-4">
        <button
          type="button"
          onClick={() => toggleSection("shopByStyle")}
          className="w-full flex items-center justify-between font-bold text-[#111111] text-[13.5px] cursor-pointer"
        >
          <span>{currentCategorySubproducts.length > 0 ? "Sub Products" : "Shop By Style"}</span>
          {openSections.shopByStyle ? (
            <ChevronUp className="w-4 h-4 text-[#666666]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#666666]" />
          )}
        </button>
        {openSections.shopByStyle && (
          <div className="mt-3 space-y-2.5">
            {styleFilterList.map(({ label, count }) => {
              const checked = selectedStyles.includes(label);
              return (
                <label key={label} className="flex items-center gap-2.5 cursor-pointer text-[#444444] hover:text-black">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => {
                      if (e.target.checked) setSelectedStyles([...selectedStyles, label]);
                      else setSelectedStyles(selectedStyles.filter((x) => x !== label));
                    }}
                    className="w-4 h-4 rounded-xs border-gray-300 text-[#740D20] focus:ring-[#740D20] accent-[#740D20]"
                  />
                  <span className="text-[12.5px]">
                    {label} <span className="text-[#888888]">({count})</span>
                  </span>
                </label>
              );
            })}
            {currentCategorySubproducts.length === 0 && (
              <button
                type="button"
                onClick={() => setShowAllStyles(!showAllStyles)}
                className="text-[12px] font-semibold text-[#111111] hover:underline flex items-center gap-1 pt-1 cursor-pointer"
              >
                <span>{showAllStyles ? "− See Less" : "v See More"}</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* 7. Occasion */}
      <div className="py-4">
        <button
          type="button"
          onClick={() => toggleSection("occasion")}
          className="w-full flex items-center justify-between font-bold text-[#111111] text-[13.5px] cursor-pointer"
        >
          <span>Occasion</span>
          {openSections.occasion ? (
            <ChevronUp className="w-4 h-4 text-[#666666]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#666666]" />
          )}
        </button>
        {openSections.occasion && (
          <div className="mt-3 space-y-2.5">
            {[
              { label: "Everyday", count: filterCounts.occasions.Everyday ?? 0 },
              { label: "Festive", count: filterCounts.occasions.Festive ?? 0 },
              { label: "Bridal & Wedding", count: filterCounts.occasions["Bridal & Wedding"] ?? 0 },
              { label: "Gifting", count: filterCounts.occasions.Gifting ?? 0 },
            ].map(({ label, count }) => {
              const checked = selectedOccasions.includes(label);
              return (
                <label key={label} className="flex items-center gap-2.5 cursor-pointer text-[#444444] hover:text-black">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => {
                      if (e.target.checked) setSelectedOccasions([...selectedOccasions, label]);
                      else setSelectedOccasions(selectedOccasions.filter((x) => x !== label));
                    }}
                    className="w-4 h-4 rounded-xs border-gray-300 text-[#740D20] focus:ring-[#740D20] accent-[#740D20]"
                  />
                  <span className="text-[12.5px]">
                    {label} <span className="text-[#888888]">({count})</span>
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="w-full bg-white font-sans min-h-screen text-[#111111]">
      {/* ========================================================================= */}
      {/* CATEGORY TITLE BANNER: Clean, Royal & Understated                         */}
      {/* ========================================================================= */}
      <div className="w-full bg-white border-b border-[#EFEBE4] px-4 sm:px-6 lg:px-8 py-3 select-none">
        <div className="max-w-[1440px] mx-auto">
          {/* Breadcrumb: Home / Rings */}
          <nav
            aria-label="Breadcrumb navigation"
            className="flex items-center gap-1.5 text-[11px] sm:text-[12px] text-[#888888] font-normal mb-1 font-sans"
          >
            <Link href="/" className="hover:text-[#740D20] transition-colors">
              Home
            </Link>
            <span className="text-[#D0C8BC]">/</span>
            <span className="text-[#333333] font-medium capitalize">{displayTitle}</span>
          </nav>

          {/* Heading: Rings (15 Designs) */}
          <div className="flex items-baseline gap-2">
            <h1
              style={{ fontFamily: '"Fraunces", ui-serif, Georgia, serif' }}
              className="font-fraunces text-[22px] sm:text-[26px] font-normal text-[#413F3A] tracking-normal leading-none capitalize"
            >
              {displayTitle}
            </h1>
            <span className="text-[12.5px] sm:text-[13.5px] text-[#777777] font-normal font-sans">
              ({filteredProducts.length} {filteredProducts.length === 1 ? "Design" : "Designs"})
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-5 pb-24 lg:pb-8">
        {/* 2-COLUMN MAIN LAYOUT: LEFT SIDEBAR FILTERS + RIGHT PRODUCT GRID */}
        <div className="flex items-start gap-8 xl:gap-10">
          {/* DESKTOP LEFT FILTER SIDEBAR  */}
          <aside className="w-[260px] xl:w-[280px] shrink-0 hidden lg:block sticky top-28 self-start max-h-[calc(100vh-140px)] overflow-y-auto pr-3 no-scrollbar">
            <div className="flex items-center justify-between pb-3 border-b border-[#EAEAEA]">
              <h2 className="text-[17px] font-bold text-[#111111] tracking-tight">
                Filters
              </h2>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-[12px] font-semibold text-[#740D20] hover:underline cursor-pointer flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Clear All</span>
                </button>
              )}
            </div>

            {/* Accordion Sections */}
            {renderFilterSections()}
          </aside>

          {/* RIGHT PRODUCT CATALOG AREA */}
          <main className="flex-1 min-w-0">
            {/* Top Toolbar: Heading, Count & Sort By Dropdown */}
            <div className="hidden lg:flex items-center justify-between pb-4 mb-4 border-b border-[#F0F0F0]">
              <div>
                <h2 className="text-[18px] sm:text-[20px] font-bold text-[#111111] tracking-tight leading-none">
                  {title || activeCategoryTitle}
                </h2>
                <p className="text-[12px] text-[#777777] mt-1 font-medium">
                  Showing {filteredProducts.length} {filteredProducts.length === 1 ? "design" : "designs"}
                </p>
              </div>

              {/* Desktop SORT BY: POPULAR ˅ dropdown */}
              <div className="relative shrink-0" ref={sortDropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsSortDropdownOpen(!isSortDropdownOpen)}
                  className="flex items-center gap-1.5 text-xs text-[#555555] font-medium hover:text-black py-1.5 px-2 rounded cursor-pointer transition-colors"
                >
                  <span className="uppercase text-[11px] font-semibold tracking-wider text-[#777777]">SORT BY:</span>
                  <span className="uppercase font-bold text-[#111111] text-[11.5px]">
                    {sortBy === "popular"
                      ? "POPULAR"
                      : sortBy === "price_asc"
                      ? "PRICE: LOW TO HIGH"
                      : sortBy === "price_desc"
                      ? "PRICE: HIGH TO LOW"
                      : "NEWEST"}
                  </span>
                  <ChevronDown className={cn("w-3.5 h-3.5 text-[#555] transition-transform", isSortDropdownOpen && "rotate-180")} />
                </button>

                {isSortDropdownOpen && (
                  <div className="absolute right-0 top-full mt-1.5 w-48 bg-white border border-[#E5E5E5] rounded-md shadow-lg py-1 z-30 animate-in fade-in zoom-in-95 duration-100">
                    {[
                      { key: "popular", label: "POPULAR" },
                      { key: "price_asc", label: "PRICE: LOW TO HIGH" },
                      { key: "price_desc", label: "PRICE: HIGH TO LOW" },
                      { key: "newest", label: "NEWEST" },
                    ].map(({ key, label }) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setSortBy(key as any);
                          setIsSortDropdownOpen(false);
                        }}
                        className={cn(
                          "w-full text-left px-3.5 py-2 text-[11.5px] font-medium transition-colors flex items-center justify-between",
                          sortBy === key ? "bg-[#F7F7F7] font-bold text-[#740D20]" : "text-[#333333] hover:bg-[#FAFAFA]"
                        )}
                      >
                        <span>{label}</span>
                        {sortBy === key && <Check className="w-3.5 h-3.5 text-[#740D20]" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Active Filter Chips Bar (Dismissible Tags) */}
            {hasActiveFilters && (
              <div className="flex items-center gap-2 flex-wrap mb-6 pb-2">
                {[
                  { key: "style", label: urlStyle && `Style: ${titleCase(urlStyle)}`, clear: () => setUrlStyle("") },
                  { key: "metal", label: urlMetal && `Metal: ${titleCase(urlMetal)}`, clear: () => setUrlMetal("") },
                  { key: "gender", label: urlGender && `For: ${titleCase(urlGender)}`, clear: () => setUrlGender("") },
                  { key: "offers", label: onlyOffers ? "On offer" : "", clear: () => setOnlyOffers(false) },
                ]
                  .filter((chip) => chip.label)
                  .map((chip) => (
                    <span key={chip.key} className="inline-flex items-center gap-1.5 bg-[#F4F4F4] text-[#222222] px-2.5 py-1 rounded-sm text-[11.5px] font-medium">
                      {chip.label}
                      <button type="button" onClick={chip.clear} aria-label={`Remove ${chip.label}`}>
                        <X className="w-3 h-3 hover:text-black cursor-pointer" />
                      </button>
                    </span>
                  ))}
                {selectedJewelleryTypes.map((t) => (
                  <span key={t} className="inline-flex items-center gap-1.5 bg-[#F4F4F4] text-[#222222] px-2.5 py-1 rounded-sm text-[11.5px] font-medium">
                    {t}
                    <button type="button" onClick={() => setSelectedJewelleryTypes(selectedJewelleryTypes.filter((x) => x !== t))}>
                      <X className="w-3 h-3 hover:text-black cursor-pointer" />
                    </button>
                  </span>
                ))}
                {selectedProductTypes.map((t) => (
                  <span key={t} className="inline-flex items-center gap-1.5 bg-[#F4F4F4] text-[#222222] px-2.5 py-1 rounded-sm text-[11.5px] font-medium">
                    {t}
                    <button type="button" onClick={() => setSelectedProductTypes(selectedProductTypes.filter((x) => x !== t))}>
                      <X className="w-3 h-3 hover:text-black cursor-pointer" />
                    </button>
                  </span>
                ))}
                {selectedPurities.map((p) => (
                  <span key={p} className="inline-flex items-center gap-1.5 bg-[#F4F4F4] text-[#222222] px-2.5 py-1 rounded-sm text-[11.5px] font-medium">
                    {p}
                    <button type="button" onClick={() => setSelectedPurities(selectedPurities.filter((x) => x !== p))}>
                      <X className="w-3 h-3 hover:text-black cursor-pointer" />
                    </button>
                  </span>
                ))}
                {selectedColors.map((c) => (
                  <span key={c} className="inline-flex items-center gap-1.5 bg-[#F4F4F4] text-[#222222] px-2.5 py-1 rounded-sm text-[11.5px] font-medium">
                    {c}
                    <button type="button" onClick={() => setSelectedColors(selectedColors.filter((x) => x !== c))}>
                      <X className="w-3 h-3 hover:text-black cursor-pointer" />
                    </button>
                  </span>
                ))}
                {selectedStyles.map((s) => (
                  <span key={s} className="inline-flex items-center gap-1.5 bg-[#F4F4F4] text-[#222222] px-2.5 py-1 rounded-sm text-[11.5px] font-medium">
                    {s}
                    <button type="button" onClick={() => setSelectedStyles(selectedStyles.filter((x) => x !== s))}>
                      <X className="w-3 h-3 hover:text-black cursor-pointer" />
                    </button>
                  </span>
                ))}
                {selectedOccasions.map((o) => (
                  <span key={o} className="inline-flex items-center gap-1.5 bg-[#F4F4F4] text-[#222222] px-2.5 py-1 rounded-sm text-[11.5px] font-medium">
                    {o}
                    <button type="button" onClick={() => setSelectedOccasions(selectedOccasions.filter((x) => x !== o))}>
                      <X className="w-3 h-3 hover:text-black cursor-pointer" />
                    </button>
                  </span>
                ))}
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-[11.5px] font-semibold text-[#740D20] hover:underline ml-1 cursor-pointer"
                >
                  Clear All
                </button>
              </div>
            )}

            {/* PRODUCT GRID (2-column on mobile) */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8 xl:gap-x-6 xl:gap-y-9">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id || product.slug}
                    className="flex flex-col group transition-all duration-300 min-w-0"
                  >
                    {/* Top Image Container: Pure White, completely borderless */}
                    <div className="relative aspect-square w-full bg-white overflow-hidden flex items-center justify-center border-0 shadow-none">
                      {/* Wishlist Heart Icon (Top-Right) */}
                      <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 z-10">
                        <JewelryWishlistHeart productId={product.id || product.slug} />
                      </div>

                      {/* Product Image */}
                      <Link
                        href={product.href}
                        className="relative w-full h-full flex items-center justify-center focus:outline-none"
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>
                    </div>

                    {/* Meta Section Below Image */}
                    <div className="pt-2 sm:pt-2.5 flex flex-col text-left min-w-0">
                      {/* Price Row */}
                      <div className="flex items-baseline gap-1.5 leading-none">
                        <span className="font-sans text-[14.5px] sm:text-[16px] font-bold text-[#111111] tracking-tight">
                          {product.priceFormatted}
                        </span>
                      </div>

                      {/* Product Title (Single-line truncated with ellipsis as in reference) */}
                      <Link
                        href={product.href}
                        className="mt-1 sm:mt-1.5 font-sans text-[12px] sm:text-[12.5px] text-[#1A1A1A] font-normal truncate block leading-tight hover:text-[#740D20] transition-colors"
                        title={product.name}
                      >
                        {product.name}
                      </Link>

                      {/* Green Promotional Tag  */}
                      {product.offer && (
                        <p className="mt-1 sm:mt-1.5 text-[10.5px] sm:text-[11.5px] font-medium text-[#008A00] tracking-tight leading-none truncate">
                          {product.offer}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Empty Search / Filter State */
              <div className="text-center py-20 px-4 bg-[#FAF9F7] rounded-xl border border-[#EDE8E0]">
                <p className="text-base font-serif font-bold text-[#222222]">
                  No designs found matching your selected filters.
                </p>
                <p className="text-xs text-[#777777] mt-1.5">
                  Try clearing some filters or searching for other jewellery collections.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-4 px-5 py-2 bg-[#740D20] text-white text-xs font-bold rounded-md hover:bg-[#5E0A1A] transition-colors shadow-2xs cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* MOBILE FILTER MODAL DRAWER */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-2xs animate-in fade-in duration-200">
          <div className="w-full max-w-sm bg-white h-full shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-right duration-200">
            {/* Header */}
            <div className="px-5 py-4 border-b border-[#EAEAEA] flex items-center justify-between">
              <span className="font-bold text-[16px] text-[#111111]">Filters</span>
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                className="p-1 text-[#666666] hover:text-black"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Filter Content */}
            <div className="flex-1 overflow-y-auto px-5 py-2">
              {renderFilterSections()}
            </div>

            {/* Footer Buttons */}
            <div className="p-4 border-t border-[#EAEAEA] bg-[#FAF9F7] flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  clearAllFilters();
                  setIsMobileFilterOpen(false);
                }}
                className="flex-1 py-2.5 px-4 rounded-md border border-[#D5D5D5] bg-white text-xs font-bold text-[#333] hover:bg-gray-50"
              >
                Clear All
              </button>
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                className="flex-1 py-2.5 px-4 rounded-md bg-[#740D20] text-white text-xs font-bold hover:bg-[#5E0A1A] shadow-2xs"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MOBILE FIXED BOTTOM ACTION BAR: SORT BY | FILTER BY     */}
      {/* ========================================================================= */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E5E5E5] shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <div className="grid grid-cols-2 divide-x divide-[#E5E5E5] items-stretch">
          {/* 1. SORT BY BUTTON */}
          <button
            type="button"
            onClick={() => setIsMobileSortOpen(true)}
            className="flex items-center justify-between px-4 py-2.5 text-left active:bg-[#F8F7F4] transition-colors cursor-pointer"
          >
            <div className="flex flex-col min-w-0 pr-1">
              <span className="text-[11.5px] font-bold text-[#111111] uppercase tracking-wider leading-none">
                Sort By
              </span>
              <span className="text-[10.5px] text-[#777777] font-normal leading-tight mt-1 truncate capitalize">
                {sortBy === "popular"
                  ? "Popular"
                  : sortBy === "price_asc"
                  ? "Price: Low to High"
                  : sortBy === "price_desc"
                  ? "Price: High to Low"
                  : "Newest"}
              </span>
            </div>
            <ArrowUpDown className="w-3.5 h-3.5 text-[#222222] shrink-0" />
          </button>

          {/* 2. FILTER BY BUTTON */}
          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(true)}
            className="flex items-center justify-between px-4 py-2.5 text-left active:bg-[#F8F7F4] transition-colors cursor-pointer"
          >
            <div className="flex flex-col min-w-0 pr-1">
              <div className="flex items-center gap-1.5">
                <span className="text-[11.5px] font-bold text-[#111111] uppercase tracking-wider leading-none">
                  Filter By
                </span>
                {hasActiveFilters && (
                  <span className="w-2 h-2 rounded-full bg-[#740D20]" />
                )}
              </div>
              <span className="text-[10.5px] text-[#777777] font-normal leading-tight mt-1 truncate">
                {hasActiveFilters
                  ? `${selectedJewelleryTypes.length + selectedProductTypes.length + selectedPurities.length + selectedColors.length + selectedStyles.length + selectedOccasions.length} Applied`
                  : "All Filters"}
              </span>
            </div>
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#222222] shrink-0" />
          </button>
        </div>
      </div>

      {/* MOBILE SORT BOTTOM SHEET MODAL */}
      {isMobileSortOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
            onClick={() => setIsMobileSortOpen(false)}
          />

          <div className="relative mt-auto w-full bg-white rounded-t-2xl shadow-2xl z-10 flex flex-col animate-in slide-in-from-bottom duration-300 max-h-[80vh]">
            <div className="p-4 border-b border-[#ECEBE8] flex items-center justify-between">
              <span className="font-serif text-[15px] font-bold text-[#111111] uppercase tracking-wider">
                Sort By
              </span>
              <button
                type="button"
                onClick={() => setIsMobileSortOpen(false)}
                className="w-7 h-7 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-700 transition-colors cursor-pointer"
                aria-label="Close sort menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-2 space-y-1 pb-6 mb-2">
              {[
                { key: "popular", label: "Popular" },
                { key: "price_asc", label: "Price: Low to High" },
                { key: "price_desc", label: "Price: High to Low" },
                { key: "newest", label: "Newest" },
              ].map(({ key, label }) => {
                const isSelected = sortBy === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setSortBy(key as any);
                      setIsMobileSortOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-3 rounded-lg text-[13.5px] transition-colors cursor-pointer",
                      isSelected
                        ? "bg-[#FAF5EC] text-[#740D20] font-bold"
                        : "text-[#333333] hover:bg-[#F9F9F9] font-medium"
                    )}
                  >
                    <span>{label}</span>
                    <div
                      className={cn(
                        "w-5 h-5 rounded-full border flex items-center justify-center transition-colors",
                        isSelected
                          ? "border-[#740D20] bg-[#740D20]"
                          : "border-stone-300 bg-white"
                      )}
                    >
                      {isSelected && (
                        <div className="w-2 h-2 rounded-full bg-white" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
