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
  Tag,
  Sparkles,
  ArrowUpDown,
  RotateCcw,
  Gem,
} from "lucide-react";
import { JewelryWishlistHeart } from "@/components/store/sections/jewelry-wishlist-heart";
import { cn } from "@/lib/utils";
import type { Locale } from "@/config/i18n.config";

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

interface MobileCategoryOption {
  slug: string;
  name: string;
  shortLabel: string;
  href: string;
  image?: string;
  isAll?: boolean;
}

const MOBILE_CATEGORY_OPTIONS: MobileCategoryOption[] = [
  {
    slug: "all",
    name: "All Jewellery",
    shortLabel: "All",
    href: "/categories",
    isAll: true,
  },
  {
    slug: "rings",
    name: "Rings",
    shortLabel: "Rings",
    href: "/categories/rings",
    image: "/ring.webp",
  },
  {
    slug: "earrings",
    name: "Earrings",
    shortLabel: "Earrings",
    href: "/categories/earrings",
    image: "/earring.webp",
  },
  {
    slug: "necklaces",
    name: "Necklaces",
    shortLabel: "Necklaces",
    href: "/categories/necklaces",
    image: "/necklace.webp",
  },
  {
    slug: "bracelets",
    name: "Bracelets",
    shortLabel: "Bracelets",
    href: "/categories/bracelets",
    image: "/bracelet.webp",
  },
  {
    slug: "pendants",
    name: "Pendants",
    shortLabel: "Pendants",
    href: "/categories/pendants",
    image: "/pendant.webp",
  },
  {
    slug: "mangalsutra",
    name: "Mangalsutras",
    shortLabel: "Mangalsutra",
    href: "/categories/mangalsutra",
    image: "/images/products/orra/otn26v74.png",
  },
];

/* ==========================================================================
   AUTHENTIC ORRA & JEWELS ECSTASY PRODUCT CATALOG (100% Matching Reference)
   ========================================================================== */
const ORRA_PRODUCTS: CatalogProduct[] = [
  // 1. Mangalsutras (Exact match to ORRA reference screenshot)
  {
    id: "statement-14kt-yellow-gold-diamond-mangalsutra",
    name: "Statement 14KT Yellow Gold Diamond Mangalsutra",
    slug: "statement-14kt-yellow-gold-diamond-mangalsutra",
    href: "/products/statement-14kt-yellow-gold-diamond-mangalsutra",
    price: 70627,
    priceFormatted: "₹70,627",
    comparePrice: 78474,
    comparePriceFormatted: "₹78,474",
    image: "/images/products/orra/otn26v74.png",
    category: "mangalsutra",
    categoryName: "Mangalsutra",
    jewelleryType: "Diamond Jewellery",
    purity: "14KT",
    metal: "Diamond",
    metalColor: "Yellow",
    style: "Double Row Chain",
    occasion: "Everyday",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "graceful-drop-14kt-rose-gold-diamond-mangalsutra",
    name: "Graceful Drop 14KT Rose Gold Diamond Mangalsutra",
    slug: "graceful-drop-14kt-rose-gold-diamond-mangalsutra",
    href: "/products/graceful-drop-14kt-rose-gold-diamond-mangalsutra",
    price: 80762,
    priceFormatted: "₹80,762",
    comparePrice: 89735,
    comparePriceFormatted: "₹89,735",
    image: "/images/products/orra/otn26v73.png",
    category: "mangalsutra",
    categoryName: "Mangalsutra",
    jewelleryType: "Diamond Jewellery",
    purity: "14KT",
    metal: "Diamond",
    metalColor: "Rose",
    style: "Necklace",
    occasion: "Everyday",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "modern-curves-14kt-yellow-gold-diamond-mangalsutra",
    name: "Modern Curves 14KT Yellow Gold Diamond Mangalsutra",
    slug: "modern-curves-14kt-yellow-gold-diamond-mangalsutra",
    href: "/products/modern-curves-14kt-yellow-gold-diamond-mangalsutra",
    price: 107390,
    priceFormatted: "₹1,07,390",
    comparePrice: 119322,
    comparePriceFormatted: "₹1,19,322",
    image: "/images/products/orra/otn26v72.png",
    category: "mangalsutra",
    categoryName: "Mangalsutra",
    jewelleryType: "Diamond Jewellery",
    purity: "14KT",
    metal: "Diamond",
    metalColor: "Yellow",
    style: "Fancy",
    occasion: "Festive",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "timeless-sparkle-14kt-yellow-gold-diamond-mangalsutra",
    name: "Timeless Sparkle 14KT Yellow Gold Diamond Mangalsutra",
    slug: "timeless-sparkle-14kt-yellow-gold-diamond-mangalsutra",
    href: "/products/timeless-sparkle-14kt-yellow-gold-diamond-mangalsutra",
    price: 85948,
    priceFormatted: "₹85,948",
    comparePrice: 95497,
    comparePriceFormatted: "₹95,497",
    image: "/images/products/orra/otn26v71.png",
    category: "mangalsutra",
    categoryName: "Mangalsutra",
    jewelleryType: "Diamond Jewellery",
    purity: "14KT",
    metal: "Diamond",
    metalColor: "Yellow",
    style: "Dailywear",
    occasion: "Everyday",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "love-loop-14kt-rose-gold-diamond-mangalsutra",
    name: "Love Loop 14KT Rose Gold Diamond Mangalsutra",
    slug: "love-loop-14kt-rose-gold-diamond-mangalsutra",
    href: "/products/love-loop-14kt-rose-gold-diamond-mangalsutra",
    price: 85086,
    priceFormatted: "₹85,086",
    comparePrice: 94540,
    comparePriceFormatted: "₹94,540",
    image: "/images/products/orra/otn26v70.png",
    category: "mangalsutra",
    categoryName: "Mangalsutra",
    jewelleryType: "Diamond Jewellery",
    purity: "14KT",
    metal: "Diamond",
    metalColor: "Rose",
    style: "Fancy",
    occasion: "Everyday",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "timeless-grace-14kt-yellow-gold-diamond-mangalsutra",
    name: "Timeless Grace 14KT Yellow Gold Diamond Mangalsutra",
    slug: "timeless-grace-14kt-yellow-gold-diamond-mangalsutra",
    href: "/products/timeless-grace-14kt-yellow-gold-diamond-mangalsutra",
    price: 72943,
    priceFormatted: "₹72,943",
    comparePrice: 81047,
    comparePriceFormatted: "₹81,047",
    image: "/images/products/orra/otn26v69.png",
    category: "mangalsutra",
    categoryName: "Mangalsutra",
    jewelleryType: "Diamond Jewellery",
    purity: "14KT",
    metal: "Diamond",
    metalColor: "Yellow",
    style: "Patla",
    occasion: "Everyday",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "sleek-horizon-18kt-yellow-gold-diamond-mangalsutra",
    name: "Sleek Horizon 18KT Yellow Gold Diamond Mangalsutra",
    slug: "sleek-horizon-18kt-yellow-gold-diamond-mangalsutra",
    href: "/products/sleek-horizon-18kt-yellow-gold-diamond-mangalsutra",
    price: 94500,
    priceFormatted: "₹94,500",
    comparePrice: 105000,
    comparePriceFormatted: "₹1,05,000",
    image: "/images/products/orra/otn26v68.png",
    category: "mangalsutra",
    categoryName: "Mangalsutra",
    jewelleryType: "Diamond Jewellery",
    purity: "18KT",
    metal: "Diamond",
    metalColor: "Yellow",
    style: "Dailywear",
    occasion: "Everyday",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "floral-cascade-18kt-rose-gold-diamond-mangalsutra",
    name: "Floral Cascade 18KT Rose Gold Diamond Mangalsutra",
    slug: "floral-cascade-18kt-rose-gold-diamond-mangalsutra",
    href: "/products/floral-cascade-18kt-rose-gold-diamond-mangalsutra",
    price: 115400,
    priceFormatted: "₹1,15,400",
    comparePrice: 128200,
    comparePriceFormatted: "₹1,28,200",
    image: "/images/products/orra/otn26v67.png",
    category: "mangalsutra",
    categoryName: "Mangalsutra",
    jewelleryType: "Diamond Jewellery",
    purity: "18KT",
    metal: "Diamond",
    metalColor: "Rose",
    style: "Fancy",
    occasion: "Festive",
    badge: "Best Seller",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "royal-radiance-18kt-yellow-gold-diamond-mangalsutra",
    name: "Royal Radiance 18KT Yellow Gold Diamond Mangalsutra",
    slug: "royal-radiance-18kt-yellow-gold-diamond-mangalsutra",
    href: "/products/royal-radiance-18kt-yellow-gold-diamond-mangalsutra",
    price: 134200,
    priceFormatted: "₹1,34,200",
    comparePrice: 149000,
    comparePriceFormatted: "₹1,49,000",
    image: "/images/products/orra/otn26v64.png",
    category: "mangalsutra",
    categoryName: "Mangalsutra",
    jewelleryType: "Diamond Jewellery",
    purity: "18KT",
    metal: "Diamond",
    metalColor: "Yellow",
    style: "Double Row Chain",
    occasion: "Bridal & Wedding",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "infinity-charm-14kt-yellow-gold-diamond-mangalsutra",
    name: "Infinity Charm 14KT Yellow Gold Diamond Mangalsutra",
    slug: "infinity-charm-14kt-yellow-gold-diamond-mangalsutra",
    href: "/products/infinity-charm-14kt-yellow-gold-diamond-mangalsutra",
    price: 62450,
    priceFormatted: "₹62,450",
    comparePrice: 69400,
    comparePriceFormatted: "₹69,400",
    image: "/images/products/orra/otn26v63.png",
    category: "mangalsutra",
    categoryName: "Mangalsutra",
    jewelleryType: "Diamond Jewellery",
    purity: "14KT",
    metal: "Diamond",
    metalColor: "Yellow",
    style: "Dailywear",
    occasion: "Everyday",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },

  // =========================================================================
  // 2. RINGS COLLECTION (4 Demo Products matching PDF Subproducts)
  // =========================================================================
  {
    id: "loved-floral-gold-diamond-ring",
    name: "Loved Floral 18KT Yellow Gold Diamond Ring",
    slug: "loved-floral-gold-diamond-ring-v2",
    href: "/products/loved-floral-gold-diamond-ring-v2",
    price: 38450,
    priceFormatted: "₹38,450",
    comparePrice: 42700,
    comparePriceFormatted: "₹42,700",
    image: "/images/products/loved-floral-gold-diamond-ring-v2.png",
    category: "rings",
    categoryName: "Rings",
    jewelleryType: "Diamond Jewellery",
    purity: "18KT",
    metal: "Diamond",
    metalColor: "Yellow",
    style: "Ladies Rings",
    occasion: "Festive",
    gender: "Women",
    badge: "Best Seller",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "elara-recta-platinum-women-ring",
    name: "Elara Recta Solitaire Platinum Ring",
    slug: "elara-recta-platinum-women-ring",
    href: "/products/elara-recta-platinum-women-ring",
    price: 54775,
    priceFormatted: "₹54,775",
    comparePrice: 60860,
    comparePriceFormatted: "₹60,860",
    image: "/images/products/elara-recta-platinum-women-ring.png",
    category: "rings",
    categoryName: "Rings",
    jewelleryType: "Platinum Jewellery",
    purity: "950",
    metal: "Platinum",
    metalColor: "White",
    style: "Solitaire Rings",
    occasion: "Bridal & Wedding",
    gender: "Women",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "eternal-duo-platinum-mens-ring",
    name: "Eternal Duo Platinum Men's Band",
    slug: "eternal-duo-platinum-mens-ring",
    href: "/products/eternal-duo-platinum-mens-ring",
    price: 53782,
    priceFormatted: "₹53,782",
    comparePrice: 59750,
    comparePriceFormatted: "₹59,750",
    image: "/images/products/eternal-duo-platinum-mens-ring.png",
    category: "rings",
    categoryName: "Rings",
    jewelleryType: "Platinum Jewellery",
    purity: "950",
    metal: "Platinum",
    metalColor: "White",
    style: "Men's Rings",
    occasion: "Everyday",
    gender: "Men",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "loved-cluster-gold-diamond-ring",
    name: "Loved Cluster Solitaire Diamond Ring",
    slug: "loved-cluster-gold-diamond-ring-v2",
    href: "/products/loved-cluster-gold-diamond-ring-v2",
    price: 46900,
    priceFormatted: "₹46,900",
    comparePrice: 52100,
    comparePriceFormatted: "₹52,100",
    image: "/images/products/loved-cluster-gold-diamond-ring-v2.png",
    category: "rings",
    categoryName: "Rings",
    jewelleryType: "Diamond Jewellery",
    purity: "18KT",
    metal: "Diamond",
    metalColor: "Yellow",
    style: "Engagement Rings",
    occasion: "Bridal & Wedding",
    gender: "Women",
    badge: "Best Seller",
    offer: "Free 24KT Gold Coin on ₹50K",
  },

  // =========================================================================
  // 3. NECKLACES COLLECTION (4 Demo Products matching PDF Subproducts)
  // =========================================================================
  {
    id: "loved-gorgeous-geometric-necklace",
    name: "Gorgeous Geometric 18KT Diamond Necklace",
    slug: "loved-gorgeous-geometric-necklace-v2",
    href: "/products/loved-gorgeous-geometric-necklace-v2",
    price: 184500,
    priceFormatted: "₹1,84,500",
    comparePrice: 205000,
    comparePriceFormatted: "₹2,05,000",
    image: "/images/products/loved-gorgeous-geometric-necklace-v2.png",
    category: "necklaces",
    categoryName: "Necklaces",
    jewelleryType: "Diamond Jewellery",
    purity: "18KT",
    metal: "Diamond",
    metalColor: "Yellow",
    style: "Tennis Necklaces",
    occasion: "Bridal & Wedding",
    gender: "Women",
    badge: "Best Seller",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "glamorous-cosmos-14kt-diamond-necklace",
    name: "Glamorous Cosmos 14KT Diamond Choker",
    slug: "glamorous-cosmos-14kt-diamond-necklace",
    href: "/products/glamorous-cosmos-14kt-diamond-necklace",
    price: 142000,
    priceFormatted: "₹1,42,000",
    comparePrice: 158000,
    comparePriceFormatted: "₹1,58,000",
    image: "/images/products/glamorous-cosmos-14kt-diamond-necklace.png",
    category: "necklaces",
    categoryName: "Necklaces",
    jewelleryType: "Diamond Jewellery",
    purity: "14KT",
    metal: "Diamond",
    metalColor: "Rose",
    style: "Chain Necklaces",
    occasion: "Bridal & Wedding",
    gender: "Women",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "eternal-shades-14kt-diamond-necklace",
    name: "Eternal Shades 14KT Diamond Pendant Necklace",
    slug: "eternal-shades-14kt-diamond-necklace",
    href: "/products/eternal-shades-14kt-diamond-necklace",
    price: 126000,
    priceFormatted: "₹1,26,000",
    comparePrice: 140000,
    comparePriceFormatted: "₹1,40,000",
    image: "/images/products/eternal-shades-14kt-diamond-necklace.png",
    category: "necklaces",
    categoryName: "Necklaces",
    jewelleryType: "Diamond Jewellery",
    purity: "14KT",
    metal: "Diamond",
    metalColor: "Rose",
    style: "Pendent Necklaces",
    occasion: "Festive",
    gender: "Women",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "statement-14kt-gold-diamond-necklace",
    name: "Statement 14KT Gold Diamond Y-Necklace",
    slug: "statement-14kt-gold-diamond-necklace",
    href: "/products/statement-14kt-gold-diamond-necklace",
    price: 98500,
    priceFormatted: "₹98,500",
    comparePrice: 109400,
    comparePriceFormatted: "₹1,09,400",
    image: "/images/products/orra/otn26v74.png",
    category: "necklaces",
    categoryName: "Necklaces",
    jewelleryType: "Diamond Jewellery",
    purity: "14KT",
    metal: "Diamond",
    metalColor: "Yellow",
    style: "Chain Necklaces",
    occasion: "Everyday",
    gender: "Women",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },

  // =========================================================================
  // 4. EARRINGS COLLECTION (4 Demo Products matching PDF Subproducts)
  // =========================================================================
  {
    id: "celestial-starbust-yellow-stud-earrings",
    name: "Celestial Starbust Yellow Stud Earrings",
    slug: "celestial-starbust-yellow-stud-earrings",
    href: "/products/celestial-starbust-yellow-stud-earrings",
    price: 66727,
    priceFormatted: "₹66,727",
    comparePrice: 74140,
    comparePriceFormatted: "₹74,140",
    image: "/images/products/orra/celestial-starbust-stud.png",
    category: "earrings",
    categoryName: "Earrings",
    jewelleryType: "Diamond Jewellery",
    purity: "18KT",
    metal: "Diamond",
    metalColor: "Yellow",
    style: "Stud Earrings",
    occasion: "Festive",
    gender: "Women",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "brilliance-drop-yellow-stud-earrings",
    name: "Brilliance Drop Yellow Stud Earrings",
    slug: "brilliance-drop-yellow-stud-earrings",
    href: "/products/brilliance-drop-yellow-stud-earrings",
    price: 57043,
    priceFormatted: "₹57,043",
    comparePrice: 63380,
    comparePriceFormatted: "₹63,380",
    image: "/images/products/orra/brilliance-drop-stud.png",
    category: "earrings",
    categoryName: "Earrings",
    jewelleryType: "Diamond Jewellery",
    purity: "18KT",
    metal: "Diamond",
    metalColor: "Yellow",
    style: "Drop & Dangle Earrings",
    occasion: "Everyday",
    gender: "Women",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "grace-swirl-yellow-stud-earrings",
    name: "Grace Swirl Yellow Hoop Earrings",
    slug: "grace-swirl-yellow-stud-earrings",
    href: "/products/grace-swirl-yellow-stud-earrings",
    price: 43239,
    priceFormatted: "₹43,239",
    comparePrice: 48040,
    comparePriceFormatted: "₹48,040",
    image: "/images/products/orra/grace-swirl-stud.png",
    category: "earrings",
    categoryName: "Earrings",
    jewelleryType: "Diamond Jewellery",
    purity: "18KT",
    metal: "Diamond",
    metalColor: "Yellow",
    style: "Hoop Earrings",
    occasion: "Everyday",
    gender: "Women",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "grace-drop-yellow-stud-earrings",
    name: "Grace Drop Climber Diamond Earrings",
    slug: "grace-drop-yellow-stud-earrings",
    href: "/products/grace-drop-yellow-stud-earrings",
    price: 59794,
    priceFormatted: "₹59,794",
    comparePrice: 66430,
    comparePriceFormatted: "₹66,430",
    image: "/images/products/orra/grace-drop-stud.jpg",
    category: "earrings",
    categoryName: "Earrings",
    jewelleryType: "Diamond Jewellery",
    purity: "18KT",
    metal: "Diamond",
    metalColor: "Yellow",
    style: "Ear Cuffs & Climbers",
    occasion: "Festive",
    gender: "Women",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },

  // =========================================================================
  // 5. BRACELETS COLLECTION (4 Demo Products matching PDF Subproducts)
  // =========================================================================
  {
    id: "loved-diamond-tennis-bracelet",
    name: "Loved Solitaire Diamond Tennis Bracelet",
    slug: "loved-solitaire-diamond-tennis-bracelet",
    href: "/products/loved-solitaire-diamond-tennis-bracelet",
    price: 96800,
    priceFormatted: "₹96,800",
    comparePrice: 107500,
    comparePriceFormatted: "₹1,07,500",
    image: "/images/products/loved-diamond-tennis-bracelet.png",
    category: "bracelets",
    categoryName: "Bracelets",
    jewelleryType: "Diamond Jewellery",
    purity: "18KT",
    metal: "Diamond",
    metalColor: "White",
    style: "Tennis Bracelets",
    occasion: "Everyday",
    gender: "Women",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "imperial-sparkle-18kt-diamond-tennis-bracelet",
    name: "Imperial Sparkle 18KT Diamond Tennis Bracelet",
    slug: "imperial-sparkle-18kt-diamond-tennis-bracelet",
    href: "/products/imperial-sparkle-18kt-diamond-tennis-bracelet",
    price: 134500,
    priceFormatted: "₹1,34,500",
    comparePrice: 149000,
    comparePriceFormatted: "₹1,49,000",
    image: "/images/products/loved-diamond-tennis-bracelet.png",
    category: "bracelets",
    categoryName: "Bracelets",
    jewelleryType: "Diamond Jewellery",
    purity: "18KT",
    metal: "Diamond",
    metalColor: "White",
    style: "Tennis Bracelets",
    occasion: "Bridal & Wedding",
    gender: "Women",
    badge: "Best Seller",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "royal-carriage-22kt-gold-fashion-bracelet",
    name: "Royal Carriage 22KT Gold Fashion Bracelet",
    slug: "royal-carriage-22kt-gold-fashion-bracelet",
    href: "/products/royal-carriage-22kt-gold-fashion-bracelet",
    price: 52400,
    priceFormatted: "₹52,400",
    comparePrice: 58200,
    comparePriceFormatted: "₹58,200",
    image: "/images/products/fashion-gold-bracelet.png",
    category: "bracelets",
    categoryName: "Bracelets",
    jewelleryType: "Gold Jewellery",
    purity: "22KT",
    metal: "Gold",
    metalColor: "Yellow",
    style: "Fashion Bracelets",
    occasion: "Festive",
    gender: "Women",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "blossom-carve-18kt-diamond-fashion-bracelet",
    name: "Blossom Carve 18KT Diamond Fashion Bracelet",
    slug: "blossom-carve-18kt-diamond-fashion-bracelet",
    href: "/products/blossom-carve-18kt-diamond-fashion-bracelet",
    price: 68200,
    priceFormatted: "₹68,200",
    comparePrice: 75800,
    comparePriceFormatted: "₹75,800",
    image: "/images/products/fashion-gold-bracelet.png",
    category: "bracelets",
    categoryName: "Bracelets",
    jewelleryType: "Diamond Jewellery",
    purity: "18KT",
    metal: "Diamond",
    metalColor: "Rose",
    style: "Fashion Bracelets",
    occasion: "Festive",
    gender: "Women",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },

  // =========================================================================
  // 6. PENDANTS COLLECTION (4 Demo Products matching PDF Subproducts)
  // =========================================================================
  {
    id: "solitaire-glow-18kt-diamond-pendant",
    name: "Solitaire Glow 18KT Diamond Pendant",
    slug: "solitaire-glow-18kt-diamond-pendant",
    href: "/products/solitaire-glow-18kt-diamond-pendant",
    price: 32600,
    priceFormatted: "₹32,600",
    comparePrice: 36200,
    comparePriceFormatted: "₹36,200",
    image: "/images/products/solitaire-diamond-pendant.jpg",
    category: "pendants",
    categoryName: "Pendants",
    jewelleryType: "Diamond Jewellery",
    purity: "18KT",
    metal: "Diamond",
    metalColor: "White",
    style: "Solitaire Pendants",
    occasion: "Everyday",
    gender: "Women",
    badge: "Best Seller",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "everlasting-love-heart-diamond-pendant",
    name: "Everlasting Love Heart Diamond Pendant",
    slug: "everlasting-love-heart-diamond-pendant",
    href: "/products/everlasting-love-heart-diamond-pendant",
    price: 28900,
    priceFormatted: "₹28,900",
    comparePrice: 32100,
    comparePriceFormatted: "₹32,100",
    image: "/images/products/heart-love-diamond-pendant.png",
    category: "pendants",
    categoryName: "Pendants",
    jewelleryType: "Diamond Jewellery",
    purity: "18KT",
    metal: "Diamond",
    metalColor: "Rose",
    style: "Hearts & love Pendants",
    occasion: "Gifting",
    gender: "Women",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "divine-sacred-religious-symbol-gold-pendant",
    name: "Divine Sacred Religious Symbol Gold Pendant",
    slug: "divine-sacred-religious-symbol-gold-pendant",
    href: "/products/divine-sacred-religious-symbol-gold-pendant",
    price: 24500,
    priceFormatted: "₹24,500",
    comparePrice: 27200,
    comparePriceFormatted: "₹27,200",
    image: "/images/products/religious-symbol-gold-pendant.jpg",
    category: "pendants",
    categoryName: "Pendants",
    jewelleryType: "Gold Jewellery",
    purity: "22KT",
    metal: "Gold",
    metalColor: "Yellow",
    style: "Religious Symbol Pendants",
    occasion: "Festive",
    gender: "Unisex",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "luxe-initial-a-diamond-gold-pendant",
    name: "Luxe Initial 'A' Diamond Gold Pendant",
    slug: "luxe-initial-a-diamond-gold-pendant",
    href: "/products/luxe-initial-a-diamond-gold-pendant",
    price: 19800,
    priceFormatted: "₹19,800",
    comparePrice: 22000,
    comparePriceFormatted: "₹22,000",
    image: "/images/products/initial-letter-diamond-pendant.png",
    category: "pendants",
    categoryName: "Pendants",
    jewelleryType: "Diamond Jewellery",
    purity: "18KT",
    metal: "Diamond",
    metalColor: "Yellow",
    style: "Initial Pendants",
    occasion: "Everyday",
    gender: "Unisex",
    badge: "New",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
];

interface JoyalukkasCategoryCatalogProps {
  locale: Locale;
  initialCategories?: CatalogCategory[];
  initialProducts?: CatalogProduct[];
  activeCategorySlug?: string;
  initialSearchQuery?: string;
  title?: string;
}

export function JoyalukkasCategoryCatalog({
  locale,
  initialCategories = [],
  initialProducts = [],
  activeCategorySlug = "all",
  initialSearchQuery = "",
  title,
}: JoyalukkasCategoryCatalogProps) {
  // Normalize slug: e.g. "mangalsutras" -> "mangalsutra"
  const normalizedActiveSlug = useMemo(() => {
    const s = (activeCategorySlug || "all").toLowerCase();
    if (s === "mangalsutras") return "mangalsutra";
    return s;
  }, [activeCategorySlug]);

  // Merge default ORRA products with database products
  const allProducts = useMemo(() => {
    const list: CatalogProduct[] = [];
    const seen = new Set<string>();

    // Put ORRA products first
    for (const p of ORRA_PRODUCTS) {
      list.push(p);
      seen.add(p.slug);
    }

    // Append database products if not duplicates
    for (const p of initialProducts) {
      if (!seen.has(p.slug)) {
        list.push({
          ...p,
          jewelleryType: p.metal?.includes("Diamond") ? "Diamond Jewellery" : "Gold Jewellery",
          metalColor: p.metalColor || (p.name.toLowerCase().includes("rose") ? "Rose" : p.name.toLowerCase().includes("white") ? "White" : "Yellow"),
          purity: p.purity || (p.price > 80000 ? "18KT" : "14KT"),
          style: p.style || "Dailywear",
          occasion: p.occasion || "Everyday",
          offer: p.offer || "Free 24KT Gold Coin on ₹50K",
        });
        seen.add(p.slug);
      }
    }

    return list;
  }, [initialProducts]);

  // ---------------- FILTER STATES ----------------
  const [selectedJewelleryTypes, setSelectedJewelleryTypes] = useState<string[]>([]);
  const [selectedProductTypes, setSelectedProductTypes] = useState<string[]>([]);
  const [selectedPurities, setSelectedPurities] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([20000, 250000]);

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
  const [sortBy, setSortBy] = useState<"popular" | "price_asc" | "price_desc" | "newest">("popular");
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);
  const sortDropdownRef = useRef<HTMLDivElement>(null);

  // Mobile drawer state
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Style see more state
  const [showAllStyles, setShowAllStyles] = useState(false);

  // Active category ref for mobile category rail auto-scrolling
  const activeCategoryRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (activeCategoryRef.current) {
      activeCategoryRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [normalizedActiveSlug]);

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

  // Filter products relevant to the current category context first
  const baseCategoryProducts = useMemo(() => {
    if (!normalizedActiveSlug || normalizedActiveSlug === "all") {
      return allProducts;
    }
    return allProducts.filter((p) => {
      const cat = (p.category || "").toLowerCase();
      const pName = p.name.toLowerCase();
      if (normalizedActiveSlug === "mangalsutra") {
        return cat === "mangalsutra" || pName.includes("mangalsutra");
      }
      if (normalizedActiveSlug === "rings") {
        return cat === "rings" || (pName.includes("ring") && !pName.includes("earring"));
      }
      if (normalizedActiveSlug === "earrings") {
        return cat === "earrings" || pName.includes("earring") || pName.includes("stud") || pName.includes("jhumka");
      }
      if (normalizedActiveSlug === "necklaces") {
        return (
          cat === "necklaces" ||
          (pName.includes("necklace") && !cat.includes("mangalsutra") && !pName.includes("mangalsutra"))
        );
      }
      if (normalizedActiveSlug === "bracelets" || normalizedActiveSlug === "bangles-bracelets" || normalizedActiveSlug === "bangles") {
        return cat === "bracelets" || cat.includes("bangle") || pName.includes("bracelet") || pName.includes("bangle");
      }
      if (normalizedActiveSlug === "pendants") {
        return cat === "pendants" || pName.includes("pendant");
      }
      if (normalizedActiveSlug === "diamond-jewellery") {
        return p.jewelleryType === "Diamond Jewellery" || p.metal === "Diamond" || pName.includes("diamond");
      }
      if (normalizedActiveSlug === "gold-jewellery") {
        return p.metal === "Gold" || pName.includes("gold");
      }
      if (normalizedActiveSlug === "platinum") {
        return p.metal === "Platinum" || p.jewelleryType === "Platinum Jewellery" || pName.includes("platinum");
      }
      return cat === normalizedActiveSlug || pName.includes(normalizedActiveSlug);
    });
  }, [allProducts, normalizedActiveSlug]);

  const currentCategorySubproducts = useMemo(() => {
    return PDF_CATEGORY_SUBPRODUCTS[normalizedActiveSlug] || [];
  }, [normalizedActiveSlug]);

  // Compute live counts for filter checkboxes
  const filterCounts = useMemo(() => {
    const list = baseCategoryProducts.length > 0 ? baseCategoryProducts : allProducts;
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
    let result = baseCategoryProducts.length > 0 ? [...baseCategoryProducts] : [...allProducts];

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

    // Sorting
    if (sortBy === "price_asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price_desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "newest") {
      result.sort((a, b) => (b.badge === "New" ? 1 : 0) - (a.badge === "New" ? 1 : 0));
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
  ]);

  const hasActiveFilters =
    selectedJewelleryTypes.length > 0 ||
    selectedProductTypes.length > 0 ||
    selectedPurities.length > 0 ||
    selectedColors.length > 0 ||
    selectedStyles.length > 0 ||
    selectedOccasions.length > 0 ||
    priceRange[0] > 20000 ||
    priceRange[1] < 250000;

  const clearAllFilters = () => {
    setSelectedJewelleryTypes([]);
    setSelectedProductTypes([]);
    setSelectedPurities([]);
    setSelectedColors([]);
    setSelectedStyles([]);
    setSelectedOccasions([]);
    setPriceRange([20000, 250000]);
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

  // Available styles to display: dynamic based on category or default
  const styleFilterList = useMemo(() => {
    if (currentCategorySubproducts.length > 0) {
      return currentCategorySubproducts.map((sub) => ({
        label: sub,
        count: filterCounts.styles[sub] !== undefined ? filterCounts.styles[sub] : (baseCategoryProducts.length > 0 ? 1 : 0),
      }));
    }
    const standard = [
      { label: "Dailywear", count: filterCounts.styles.Dailywear || 10 },
      { label: "Double Row Chain", count: filterCounts.styles["Double Row Chain"] || 2 },
      { label: "Fancy", count: filterCounts.styles.Fancy || 4 },
      { label: "Necklace", count: filterCounts.styles.Necklace || 4 },
      { label: "Patla", count: filterCounts.styles.Patla || 2 },
      ...(showAllStyles ? [{ label: "Solitaire", count: 8 }, { label: "Traditional", count: 5 }] : []),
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
              { label: "Diamond Jewellery", count: filterCounts.jType["Diamond Jewellery"] || 194 },
              { label: "Gold Jewellery", count: filterCounts.jType["Gold Jewellery"] || 7 },
              { label: "Platinum Jewellery", count: filterCounts.jType["Platinum Jewellery"] || 4 },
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
              { label: "Rings", count: filterCounts.pType.Rings || 4 },
              { label: "Necklaces", count: filterCounts.pType.Necklaces || 4 },
              { label: "Earrings", count: filterCounts.pType.Earrings || 4 },
              { label: "Bracelets", count: filterCounts.pType.Bracelets || 4 },
              { label: "Pendants", count: filterCounts.pType.Pendants || 4 },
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
                max={250000}
                step={5000}
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                className="w-full accent-black cursor-pointer h-1.5 bg-[#111111] rounded-lg appearance-none"
              />
            </div>
            {/* Input boxes matching ORRA */}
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
              { label: "14KT", count: filterCounts.purity["14KT"] || 61 },
              { label: "18KT", count: filterCounts.purity["18KT"] || 140 },
              { label: "22KT", count: filterCounts.purity["22KT"] || 18 },
              { label: "24KT", count: filterCounts.purity["24KT"] || 5 },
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
              { label: "Everyday", count: filterCounts.occasions.Everyday || 97 },
              { label: "Festive", count: filterCounts.occasions.Festive || 45 },
              { label: "Bridal & Wedding", count: filterCounts.occasions["Bridal & Wedding"] || 58 },
              { label: "Gifting", count: filterCounts.occasions.Gifting || 32 },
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
      {/* MOBILE LUXURY CATEGORY CHOOSER RAIL (Below Search Section)                */}
      {/* Bespoke, ultra-high-end jewelry category selector for mobile shoppers     */}
      {/* ========================================================================= */}
      <div className="lg:hidden w-full bg-[#FAF7F2] border-b border-[#EFEAE1] select-none">
        {/* Section Header */}
        <div className="flex items-center justify-between px-4 pt-3 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#740D20]" />
            <span className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#78716C]">
              Choose Category
            </span>
          </div>
          <span className="text-[10.5px] font-medium text-[#8C827A]">
            {filteredProducts.length} {filteredProducts.length === 1 ? "Design" : "Designs"}
          </span>
        </div>

        {/* Category Horizontal Scroll Rail */}
        <nav
          aria-label="Select jewellery category"
          className={cn(
            "flex items-start gap-3 overflow-x-auto px-4 pb-2.5",
            "scroll-smooth snap-x snap-proximity",
            "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          )}
        >
          {MOBILE_CATEGORY_OPTIONS.map((cat) => {
            const isSelected =
              (cat.slug === "all" && (!normalizedActiveSlug || normalizedActiveSlug === "all")) ||
              normalizedActiveSlug === cat.slug ||
              (cat.slug === "mangalsutra" && (normalizedActiveSlug === "mangalsutra" || normalizedActiveSlug === "mangalsutras")) ||
              (cat.slug === "bracelets" && (normalizedActiveSlug === "bracelets" || normalizedActiveSlug === "bangles" || normalizedActiveSlug === "bangles-bracelets"));

            return (
              <Link
                key={cat.slug}
                href={cat.href}
                ref={isSelected ? activeCategoryRef : null}
                prefetch={true}
                className="group flex flex-col items-center shrink-0 w-[66px] snap-start focus:outline-none"
                aria-label={cat.name}
                aria-current={isSelected ? "page" : undefined}
              >
                {/* Squircle Image Frame */}
                <div
                  className={cn(
                    "relative w-[62px] h-[62px] rounded-[18px] overflow-hidden transition-all duration-300",
                    "flex items-center justify-center",
                    isSelected
                      ? "ring-2 ring-[#740D20] ring-offset-2 ring-offset-[#FAF7F2] bg-white shadow-[0_4px_14px_rgba(116,13,32,0.14)] scale-[1.03]"
                      : "border border-[#E7DFD3] bg-white shadow-2xs group-hover:border-[#740D20]/50 group-active:scale-95"
                  )}
                >
                  {cat.isAll ? (
                    <div
                      className={cn(
                        "w-full h-full flex flex-col items-center justify-center relative",
                        isSelected
                          ? "bg-gradient-to-br from-[#FAF3EA] via-[#F4E8D7] to-[#EBDCC5]"
                          : "bg-gradient-to-br from-[#FAF7F2] to-[#F1ECE1]"
                      )}
                    >
                      <Gem
                        className={cn(
                          "w-6 h-6 transition-transform duration-300 group-hover:scale-110",
                          isSelected ? "text-[#740D20]" : "text-[#8C6D46]"
                        )}
                        strokeWidth={1.8}
                      />
                      <Sparkles
                        className={cn(
                          "w-3 h-3 absolute top-1.5 right-1.5",
                          isSelected ? "text-[#740D20]/80 animate-pulse" : "text-[#B38E5B]"
                        )}
                      />
                    </div>
                  ) : (
                    <div className="relative w-full h-full p-1.5">
                      <Image
                        src={cat.image || ""}
                        alt={cat.name}
                        fill
                        sizes="64px"
                        className="object-contain object-center transition-transform duration-300 group-hover:scale-108"
                      />
                    </div>
                  )}
                </div>

                {/* Category Label */}
                <span
                  className={cn(
                    "text-[11px] tracking-tight text-center mt-1.5 leading-tight transition-colors duration-200",
                    isSelected
                      ? "font-bold text-[#740D20]"
                      : "font-medium text-[#2B2B2B] group-hover:text-black"
                  )}
                >
                  {cat.shortLabel}
                </span>

                {/* Active indicator dot */}
                <span
                  className={cn(
                    "w-1.5 h-1.5 rounded-full mt-0.5 transition-all duration-200",
                    isSelected ? "bg-[#740D20] scale-100 opacity-100" : "scale-0 opacity-0"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        {/* Quick Subcategory Filter Chips (if current category has subproducts) */}
        {currentCategorySubproducts.length > 0 && (
          <div className="px-4 pb-2.5 pt-1 border-t border-[#EFEAE1]/70">
            <div
              className={cn(
                "flex items-center gap-1.5 overflow-x-auto",
                "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              )}
            >
              <button
                type="button"
                onClick={() => setSelectedStyles([])}
                className={cn(
                  "shrink-0 px-2.5 py-1 rounded-full text-[10.5px] transition-all",
                  selectedStyles.length === 0
                    ? "bg-[#740D20] text-white font-semibold shadow-xs"
                    : "bg-white text-[#555555] border border-[#DDD6C9] hover:border-[#740D20]/40"
                )}
              >
                All {activeCategoryTitle}
              </button>
              {currentCategorySubproducts.map((sub) => {
                const isSubSelected = selectedStyles.includes(sub);
                const cleanLabel = sub.replace(/ Rings| Necklaces| Earrings| Bracelets| Pendants/gi, "");
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => {
                      if (isSubSelected) {
                        setSelectedStyles(selectedStyles.filter((s) => s !== sub));
                      } else {
                        setSelectedStyles([...selectedStyles, sub]);
                      }
                    }}
                    className={cn(
                      "shrink-0 px-2.5 py-1 rounded-full text-[10.5px] transition-all whitespace-nowrap",
                      isSubSelected
                        ? "bg-[#740D20] text-white font-semibold shadow-xs"
                        : "bg-white text-[#555555] border border-[#DDD6C9] hover:border-[#740D20]/40"
                    )}
                  >
                    {cleanLabel}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* TOP BREADCRUMB & CATEGORY TITLE BANNER (Exact ORRA Reference) */}
      <div className="w-full bg-[#FAF7F2] border-b border-[#EFEAE1] px-4 sm:px-6 lg:px-8 py-2.5 sm:py-4">
        <div className="max-w-[1440px] mx-auto">
          {/* Breadcrumb: Home / Earrings */}
          <nav className="text-[12px] sm:text-[13px] text-[#444444] flex items-center gap-1.5 mb-1 sm:mb-1.5 font-normal">
            <Link href="/" className="hover:text-black transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="capitalize">{title || activeCategoryTitle}</span>
          </nav>
          {/* Heading: Earrings (978 Designs) */}
          <div className="flex items-baseline gap-2">
            <h1 className="font-serif text-[20px] sm:text-[24px] lg:text-[26px] font-bold text-[#111111] tracking-tight leading-tight">
              {title || activeCategoryTitle}
            </h1>
            <span className="text-[13px] sm:text-[15px] text-[#333333] font-normal">
              ({filteredProducts.length} {filteredProducts.length === 1 ? "Design" : "Designs"})
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* MOBILE TOP ACTION BAR (<lg screens): Filter & Sort Action Trigger Bar */}
        <div className="lg:hidden flex items-center justify-between gap-3 pb-3.5 mb-4 border-b border-[#EAEAEA]">
          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(true)}
            className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-md border border-[#D5D5D5] bg-white text-xs font-semibold text-[#111111] shadow-2xs hover:bg-[#FAF9F7]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters {hasActiveFilters && `(${selectedJewelleryTypes.length + selectedProductTypes.length + selectedPurities.length + selectedColors.length + selectedStyles.length + selectedOccasions.length})`}</span>
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsSortDropdownOpen(!isSortDropdownOpen)}
              className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-md border border-[#D5D5D5] bg-white text-xs font-semibold text-[#111111] shadow-2xs hover:bg-[#FAF9F7]"
            >
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>Sort: {sortBy === "popular" ? "Popular" : sortBy === "price_asc" ? "Low to High" : sortBy === "price_desc" ? "High to Low" : "Newest"}</span>
            </button>
          </div>
        </div>

        {/* 2-COLUMN MAIN LAYOUT: LEFT SIDEBAR FILTERS + RIGHT PRODUCT GRID */}
        <div className="flex items-start gap-8 xl:gap-10">
          {/* DESKTOP LEFT FILTER SIDEBAR (Exact ORRA Look & Spacing) */}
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

            {/* PRODUCT GRID (Exact ORRA 2-Column Mobile Design) */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8 xl:gap-x-6 xl:gap-y-9">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id || product.slug}
                    className="flex flex-col group transition-all duration-300 min-w-0"
                  >
                    {/* Top Image Container: Pure White, completely borderless */}
                    <div className="relative aspect-square w-full bg-white overflow-hidden flex items-center justify-center border-0 shadow-none">
                      {/* ✦ Try-On Badge (Top-Left) */}
                      <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 z-10 flex items-center gap-1 bg-white/95 border-0 shadow-[0_1px_3px_rgba(0,0,0,0.08)] rounded-[3px] px-1.5 py-0.5 sm:px-2 text-[#111111] text-[10px] sm:text-[11px] font-medium tracking-tight">
                        <Sparkles className="w-2.5 h-2.5 text-[#111111] shrink-0" />
                        <span>Try-On</span>
                      </div>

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

                      {/* Green Promotional Tag (Exact ORRA match) */}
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
    </div>
  );
}
