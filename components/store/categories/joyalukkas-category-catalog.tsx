"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Link from "@/components/language/link";
import { AppImage as Image } from "@/components/ui/app-image";
import {
  Search,
  ArrowUpDown,
  SlidersHorizontal,
  Truck,
  Tag,
  ExternalLink,
  X,
  Check,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { JewelryWishlistHeart } from "@/components/store/sections/jewelry-wishlist-heart";
import { useQuickViewOpener } from "@/components/products/quick-view-context";
import { cn } from "@/lib/utils";
import { JoyalukkasSearchBar } from "@/components/search/joyalukkas-search-bar";
import {
  FacebookGlyph,
  XGlyph,
  WhatsAppGlyph,
  PinterestGlyph,
} from "@/components/ui/brand-glyphs";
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
  badge?: "Express Delivery" | "New" | string;
  hasTryOn?: boolean;
  offer?: string;
  purity?: "22KT" | "18KT" | "14KT" | "24KT" | "950" | string;
  metal?: "Gold" | "Diamond" | "Platinum" | "Rose Gold" | string;
  gender?: "Women" | "Men" | "Unisex" | "Kids" | string;
}

/* ==========================================================================
   AUTHENTIC CATEGORY THUMBNAIL ICONS (Joyalukkas Reference)
   ========================================================================== */
const CategoryEarringsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#C98A4B]" aria-hidden="true">
    <circle cx="8" cy="5" r="2" fill="#E5A85D" stroke="#A96E2E" strokeWidth="0.8" />
    <path d="M8 7v2" stroke="#A96E2E" strokeWidth="1" strokeLinecap="round" />
    <path d="M8 9c-1.5 2-2 3.5-2 5a2 2 0 0 0 4 0c0-1.5-.5-3-2-5z" fill="#D32F2F" stroke="#8A1528" strokeWidth="0.8" />
    <circle cx="8" cy="14" r="0.75" fill="#FFF" />
    <circle cx="16" cy="5" r="2" fill="#E5A85D" stroke="#A96E2E" strokeWidth="0.8" />
    <path d="M16 7v2" stroke="#A96E2E" strokeWidth="1" strokeLinecap="round" />
    <path d="M16 9c-1.5 2-2 3.5-2 5a2 2 0 0 0 4 0c0-1.5-.5-3-2-5z" fill="#D32F2F" stroke="#8A1528" strokeWidth="0.8" />
    <circle cx="16" cy="14" r="0.75" fill="#FFF" />
  </svg>
);

const CategoryPendantsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#C98A4B]" aria-hidden="true">
    <path d="M5 3c2 5 5 9 7 9s5-4 7-9" stroke="#A96E2E" strokeWidth="1" strokeLinecap="round" />
    <circle cx="12" cy="13.5" r="1.5" fill="#E5A85D" stroke="#A96E2E" strokeWidth="0.8" />
    <path d="M12 15c-1.8 2-2.5 3.5-2.5 5a2.5 2.5 0 0 0 5 0c0-1.5-.7-3-2.5-5z" fill="#E5A85D" stroke="#A96E2E" strokeWidth="0.8" />
    <circle cx="12" cy="19.5" r="1" fill="#FFF" />
  </svg>
);

const CategoryRingsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#C98A4B]" aria-hidden="true">
    <ellipse cx="12" cy="15" rx="7" ry="5.5" stroke="#A96E2E" strokeWidth="1.6" />
    <ellipse cx="12" cy="15" rx="5" ry="3.8" stroke="#E5A85D" strokeWidth="0.8" />
    <path d="M12 4l3 3.5h-6L12 4z" fill="#D3F4FF" stroke="#0284C7" strokeWidth="0.8" />
    <circle cx="12" cy="8" r="1.8" fill="#FFF" stroke="#A96E2E" strokeWidth="0.8" />
    <path d="M12 2v2M9.5 3.5l1.5 1.5M14.5 3.5l-1.5 1.5" stroke="#E5A85D" strokeWidth="0.8" strokeLinecap="round" />
  </svg>
);

const CategoryBanglesIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#C98A4B]" aria-hidden="true">
    <ellipse cx="12" cy="12" rx="9" ry="6" stroke="#A96E2E" strokeWidth="1.8" />
    <ellipse cx="12" cy="12" rx="7" ry="4.5" stroke="#E5A85D" strokeWidth="0.8" />
    <circle cx="6" cy="12" r="1" fill="#D32F2F" />
    <circle cx="12" cy="6" r="1" fill="#D32F2F" />
    <circle cx="18" cy="12" r="1" fill="#D32F2F" />
    <circle cx="12" cy="18" r="1" fill="#D32F2F" />
  </svg>
);

const CategoryMangalsutraIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#C98A4B]" aria-hidden="true">
    <path d="M5 4c2 4 4 8 7 10 3-2 5-6 7-10" stroke="#251E1B" strokeWidth="1.2" strokeDasharray="1.5 1.5" />
    <circle cx="12" cy="15" r="2.5" fill="#E5A85D" stroke="#A96E2E" strokeWidth="0.8" />
    <circle cx="9.5" cy="15" r="1.5" fill="#E5A85D" />
    <circle cx="14.5" cy="15" r="1.5" fill="#E5A85D" />
    <path d="M12 17.5v2" stroke="#A96E2E" strokeWidth="1" strokeLinecap="round" />
    <circle cx="12" cy="20" r="1" fill="#D32F2F" />
  </svg>
);

const CategoryNecklacesIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#C98A4B]" aria-hidden="true">
    <path d="M4 6c2 7 5 11 8 11s6-4 8-11" stroke="#A96E2E" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M6 7.5c2 5 4 8 6 8s4-3 6-8" stroke="#E5A85D" strokeWidth="0.8" />
    <circle cx="12" cy="18" r="1.5" fill="#D32F2F" stroke="#8A1528" strokeWidth="0.6" />
    <circle cx="9" cy="16.5" r="1.2" fill="#E5A85D" />
    <circle cx="15" cy="16.5" r="1.2" fill="#E5A85D" />
  </svg>
);

const CategorySetsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#C98A4B]" aria-hidden="true">
    <path d="M6 5c1.5 4 3.5 6 6 6s4.5-2 6-6" stroke="#A96E2E" strokeWidth="1" />
    <circle cx="12" cy="12" r="1.2" fill="#D32F2F" />
    <circle cx="5" cy="16" r="1.5" fill="#E5A85D" stroke="#A96E2E" strokeWidth="0.6" />
    <circle cx="19" cy="16" r="1.5" fill="#E5A85D" stroke="#A96E2E" strokeWidth="0.6" />
  </svg>
);

const CategoryCoinsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#C98A4B]" aria-hidden="true">
    <circle cx="12" cy="12" r="8" fill="#F8E3A1" stroke="#A96E2E" strokeWidth="1.4" />
    <circle cx="12" cy="12" r="6" stroke="#C98A4B" strokeWidth="0.8" strokeDasharray="1.5 1.5" />
    <circle cx="12" cy="12" r="2.5" fill="#E5A85D" stroke="#A96E2E" strokeWidth="0.6" />
  </svg>
);

const CategoryAllIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#C98A4B]" aria-hidden="true">
    <path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2z" fill="#FCECDA" stroke="#A96E2E" strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);

function CategoryCardThumbnail({ slug, image, name }: { slug: string; image?: string; name: string }) {
  const [imgError, setImgError] = useState(false);
  const s = slug.toLowerCase();

  const getFallbackIcon = () => {
    if (s.includes("earring")) return <CategoryEarringsIcon />;
    if (s.includes("pendant")) return <CategoryPendantsIcon />;
    if (s.includes("ring")) return <CategoryRingsIcon />;
    if (s.includes("bangle") || s.includes("bracelet")) return <CategoryBanglesIcon />;
    if (s.includes("mangalsutra")) return <CategoryMangalsutraIcon />;
    if (s.includes("necklace") || s.includes("chain")) return <CategoryNecklacesIcon />;
    if (s.includes("set")) return <CategorySetsIcon />;
    if (s.includes("coin") || s.includes("bar")) return <CategoryCoinsIcon />;
    return <CategoryAllIcon />;
  };

  if (image && !imgError) {
    return (
      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover"
        onError={() => setImgError(true)}
      />
    );
  }

  return getFallbackIcon();
}

const DEFAULT_CATEGORIES: CatalogCategory[] = [
  {
    id: "earrings",
    name: "Earrings",
    slug: "earrings",
    image: "/images/categories/earrings.jpg",
    count: 1840,
  },
  {
    id: "pendants",
    name: "Pendants",
    slug: "pendants",
    image: "/images/categories/pendants.jpg",
    count: 1220,
  },
  {
    id: "rings",
    name: "Rings",
    slug: "rings",
    image: "/images/categories/rings.jpg",
    count: 1450,
  },
  {
    id: "bangles",
    name: "Bangles",
    slug: "bangles",
    image: "/images/categories/bangles.jpg",
    count: 830,
  },
  {
    id: "mangalsutra",
    name: "Mangalsutra",
    slug: "mangalsutra",
    image: "/images/categories/mangalsutra.jpg",
    count: 420,
  },
  {
    id: "necklaces",
    name: "Necklaces",
    slug: "necklaces",
    image: "/images/categories/necklaces.jpg",
    count: 910,
  },
  {
    id: "jewellery-sets",
    name: "Jewellery Sets",
    slug: "jewellery-sets",
    image: "/images/categories/jewellery-sets.jpg",
    count: 320,
  },
  {
    id: "gold-coins",
    name: "Gold Coins",
    slug: "gold-coins",
    image: "/images/categories/mangalsutra.jpg",
    count: 110,
  },
  {
    id: "all",
    name: "All Jewellery",
    slug: "all",
    image: "",
    count: 6213,
  },
];

// Reference products exactly matching the Joyalukkas design
const REFERENCE_PRODUCTS: CatalogProduct[] = [
  {
    id: "elara-recta-platinum-women-ring",
    name: "Elara Recta Platinum Women Ring",
    slug: "elara-recta-platinum-women-ring",
    href: "/products/moonlit-shades-9kt-diamond-ring",
    price: 34775,
    priceFormatted: "₹34,775",
    comparePrice: 41502,
    comparePriceFormatted: "₹41,502",
    image: "/images/products/elara-recta-platinum-women-ring.jpg",
    category: "rings",
    categoryName: "Rings",
    badge: "New",
    hasTryOn: true,
    offer: "50% Off on Making Value",
    purity: "950",
    metal: "Platinum",
    gender: "Women",
  },
  {
    id: "eternal-duo-platinum-mens-ring",
    name: "Eternal Duo Platinum Mens Ring",
    slug: "eternal-duo-platinum-mens-ring",
    href: "/products/loved-floral-gold-diamond-ring-v2",
    price: 53782,
    priceFormatted: "₹53,782",
    comparePrice: 64237,
    comparePriceFormatted: "₹64,237",
    image: "/images/products/eternal-duo-platinum-mens-ring.jpg",
    category: "rings",
    categoryName: "Rings",
    badge: "New",
    hasTryOn: false,
    offer: "50% Off on Making Value",
    purity: "950",
    metal: "Platinum",
    gender: "Men",
  },
  {
    id: "recta-beam-platinum-women-ring",
    name: "Recta Beam Platinum Women Ring",
    slug: "recta-beam-platinum-women-ring",
    href: "/products/moonlit-shades-9kt-diamond-ring",
    price: 27808,
    priceFormatted: "₹27,808",
    comparePrice: 33257,
    comparePriceFormatted: "₹33,257",
    image: "/images/products/recta-beam-platinum-women-ring.jpg",
    category: "rings",
    categoryName: "Rings",
    badge: "New",
    hasTryOn: false,
    offer: "50% Off on Making Value",
    purity: "950",
    metal: "Platinum",
    gender: "Women",
  },
  {
    id: "recta-beam-platinum-men-ring",
    name: "Recta Beam Platinum Men Ring",
    slug: "recta-beam-platinum-men-ring",
    href: "/products/swirling-shades-14kt-diamond-ring",
    price: 45005,
    priceFormatted: "₹45,005",
    comparePrice: 54224,
    comparePriceFormatted: "₹54,224",
    image: "/images/products/recta-beam-platinum-men-ring.jpg",
    category: "rings",
    categoryName: "Rings",
    badge: "New",
    hasTryOn: false,
    offer: "50% Off on Making Value",
    purity: "950",
    metal: "Platinum",
    gender: "Men",
  },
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
    categoryName: "Pendants",
    badge: "+ Try-On",
    offer: "50% Off on Making Value",
    purity: "18KT",
    metal: "Diamond",
    gender: "Women",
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
    categoryName: "Pendants",
    badge: "+ Try-On",
    offer: "50% Off on Making Value",
    purity: "22KT",
    metal: "Gold",
    gender: "Women",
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
    categoryName: "Pendants",
    badge: "+ Try-On",
    offer: "50% Off on Making Value",
    purity: "22KT",
    metal: "Gold",
    gender: "Women",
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
    categoryName: "Pendants",
    badge: "+ Try-On",
    offer: "50% Off on Making Value",
    purity: "22KT",
    metal: "Gold",
    gender: "Women",
  },
  {
    id: "floral-grace-gold-necklace",
    name: "Floral Grace Gold Necklace",
    slug: "floral-grace-gold-necklace",
    href: "/products/loved-gorgeous-geometric-necklace-v2",
    price: 42500,
    priceFormatted: "₹42,500",
    comparePrice: 47000,
    comparePriceFormatted: "₹47,000",
    image: "/images/products/loved-gorgeous-geometric-necklace-v2.jpg",
    category: "necklaces",
    categoryName: "Necklaces",
    badge: "Best Seller",
    offer: "50% Off on Making Value",
    purity: "22KT",
    metal: "Gold",
    gender: "Women",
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
    categoryName: "Rings",
    badge: "Express Delivery",
    offer: "50% Off on Making Value",
    purity: "22KT",
    metal: "Gold",
    gender: "Men",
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
    categoryName: "Earrings",
    badge: "Express Delivery",
    offer: "50% Off on Making Value",
    purity: "22KT",
    metal: "Gold",
    gender: "Women",
  },
  {
    id: "geometric-lustre-22kt-ring",
    name: "Geometric Lustre 22KT Gold Ring",
    slug: "geometric-lustre-22kt-ring",
    href: "/products/swirling-shades-14kt-diamond-ring",
    price: 24850,
    priceFormatted: "₹24,850",
    comparePrice: 27600,
    comparePriceFormatted: "₹27,600",
    image: "/images/products/swirling-shades-14kt-diamond-ring.png",
    category: "rings",
    categoryName: "Rings",
    badge: "New",
    offer: "50% Off on Making Value",
    purity: "22KT",
    metal: "Gold",
    gender: "Men",
  },
  {
    id: "autumn-leaf-22kt-gold-studs",
    name: "Autumn Leaf 22KT Gold Studs",
    slug: "autumn-leaf-22kt-gold-studs",
    href: "/products/sparkling-cosmos-14kt-diamond-earrings",
    price: 16920,
    priceFormatted: "₹16,920",
    comparePrice: 18800,
    comparePriceFormatted: "₹18,800",
    image: "/images/products/sparkling-cosmos-14kt-diamond-earrings.png",
    category: "earrings",
    categoryName: "Earrings",
    badge: "New",
    offer: "50% Off on Making Value",
    purity: "22KT",
    metal: "Gold",
    gender: "Women",
  },
  {
    id: "pretty-swirl-diamond-studs",
    name: "Pretty Swirl Design Diamond Studs",
    slug: "pretty-swirl-design-diamond-studs",
    href: "/products/loved-pretty-swirl-diamond-studs-v2",
    price: 37923,
    priceFormatted: "₹37,923",
    comparePrice: 42000,
    comparePriceFormatted: "₹42,000",
    image: "/images/products/loved-pretty-swirl-diamond-studs-v2.jpg",
    category: "earrings",
    categoryName: "Earrings",
    badge: "Express Delivery",
    offer: "50% Off on Making Value",
    purity: "18KT",
    metal: "Diamond",
    gender: "Women",
  },
  {
    id: "gorgeous-geometric-rose-gold-necklace",
    name: "Gorgeous Geometric Rose Gold Necklace",
    slug: "gorgeous-geometric-rose-gold-necklace",
    href: "/products/loved-gorgeous-geometric-necklace-v2",
    price: 91668,
    priceFormatted: "₹91,668",
    comparePrice: 105000,
    comparePriceFormatted: "₹1,05,000",
    image: "/images/products/loved-gorgeous-geometric-necklace-v2.jpg",
    category: "necklaces",
    categoryName: "Necklaces",
    badge: "New",
    offer: "50% Off on Making Value",
    purity: "18KT",
    metal: "Rose Gold",
    gender: "Women",
  },
  {
    id: "moonlit-shades-9kt-ring",
    name: "Moonlit Shades 9KT Diamond Ring",
    slug: "moonlit-shades-9kt-diamond-ring",
    href: "/products/moonlit-shades-9kt-diamond-ring",
    price: 28905,
    priceFormatted: "₹28,905",
    comparePrice: 30426,
    comparePriceFormatted: "₹30,426",
    image: "/images/products/moonlit-shades-9kt-diamond-ring.png",
    category: "rings",
    categoryName: "Rings",
    badge: "Express Delivery",
    offer: "Flat 5% Selling Price",
    purity: "14KT",
    metal: "Diamond",
    gender: "Women",
  },
  {
    id: "sparkling-teardrop-earrings",
    name: "Sparkling Teardrop Design Diamond Earrings",
    slug: "sparkling-teardrop-design-diamond-earrings",
    href: "/products/loved-sparkling-teardrop-earrings-v2",
    price: 38713,
    priceFormatted: "₹38,713",
    comparePrice: 44000,
    comparePriceFormatted: "₹44,000",
    image: "/images/products/loved-sparkling-teardrop-earrings-v2.jpg",
    category: "earrings",
    categoryName: "Earrings",
    badge: "New",
    offer: "50% Off on Making Value",
    purity: "18KT",
    metal: "Diamond",
    gender: "Women",
  },
  {
    id: "eternal-shades-14kt-necklace",
    name: "Eternal Shades 14KT Diamond Necklace",
    slug: "eternal-shades-14kt-diamond-necklace",
    href: "/products/eternal-shades-14kt-diamond-necklace",
    price: 115334,
    priceFormatted: "₹1,15,334",
    comparePrice: 128000,
    comparePriceFormatted: "₹1,28,000",
    image: "/images/products/eternal-shades-14kt-diamond-necklace.png",
    category: "necklaces",
    categoryName: "Necklaces",
    badge: "Express Delivery",
    offer: "Free 24KT Gold Coin on ₹50K",
    purity: "14KT",
    metal: "Diamond",
    gender: "Women",
  },
  {
    id: "swirling-shades-14kt-ring",
    name: "Swirling Shades 14KT Diamond Ring",
    slug: "swirling-shades-14kt-diamond-ring",
    href: "/products/swirling-shades-14kt-diamond-ring",
    price: 262948,
    priceFormatted: "₹2,62,948",
    comparePrice: 275000,
    comparePriceFormatted: "₹2,75,000",
    image: "/images/products/swirling-shades-14kt-diamond-ring.png",
    category: "rings",
    categoryName: "Rings",
    badge: "Express Delivery",
    offer: "Free 24KT Gold Coin on ₹50K",
    purity: "14KT",
    metal: "Diamond",
    gender: "Women",
  },
  {
    id: "classic-brilliance-tennis-bracelet",
    name: "Classic Brilliance Diamond Tennis Bracelet",
    slug: "classic-brilliance-diamond-tennis-bracelet",
    href: "/products/loved-diamond-tennis-bracelet",
    price: 114500,
    priceFormatted: "₹114,500",
    comparePrice: 125000,
    comparePriceFormatted: "₹125,000",
    image: "/images/products/loved-diamond-tennis-bracelet.jpg",
    category: "bangles",
    categoryName: "Bangles",
    badge: "New",
    offer: "50% Off on Making Value",
    purity: "18KT",
    metal: "Diamond",
    gender: "Women",
  },
  {
    id: "glamorous-cosmos-necklace",
    name: "Glamorous Cosmos 14KT Diamond Necklace",
    slug: "glamorous-cosmos-14kt-diamond-necklace",
    href: "/products/glamorous-cosmos-14kt-diamond-necklace",
    price: 154244,
    priceFormatted: "₹1,54,244",
    comparePrice: 170000,
    comparePriceFormatted: "₹170,000",
    image: "/images/products/glamorous-cosmos-14kt-diamond-necklace.png",
    category: "necklaces",
    categoryName: "Necklaces",
    badge: "Express Delivery",
    offer: "Free 24KT Gold Coin on ₹50K",
    purity: "14KT",
    metal: "Diamond",
    gender: "Women",
  },
];

type SortOption = "best_match" | "newest" | "price_asc" | "price_desc" | "popularity";

const SORT_LABELS: Record<SortOption, string> = {
  best_match: "BEST MATCH",
  newest: "NEW ARRIVAL",
  price_asc: "PRICE: LOW TO HIGH",
  price_desc: "PRICE: HIGH TO LOW",
  popularity: "MOST POPULAR",
};

export interface FilterTabConfig {
  id: string;
  label: string;
  options: string[];
}

export const JOYALUKKAS_FILTER_GROUPS: FilterTabConfig[] = [
  {
    id: "productType",
    label: "Product Type",
    options: [
      "Bracelets",
      "Earrings",
      "Gold Coins",
      "Sindoor Box",
      "Articles",
      "Idols",
      "Gold Bars",
      "Silver Coins",
      "Silver Bars",
      "Pendants",
      "Rings",
      "Nosepins",
      "Bangles",
      "Chains",
      "Jewellery Sets",
      "Mangalsutras",
      "Necklaces",
    ],
  },
  {
    id: "material",
    label: "Material",
    options: ["Gold", "Diamond", "Platinum", "Silver", "Gemstone", "Pearl", "Solitaire"],
  },
  {
    id: "metal",
    label: "Metal",
    options: ["22KT Gold", "18KT Gold", "14KT Gold", "24KT Gold", "Platinum 950", "925 Silver"],
  },
  {
    id: "metalColor",
    label: "Metal Color",
    options: ["Yellow Gold", "White Gold", "Rose Gold", "Two Tone", "Tri Tone"],
  },
  {
    id: "price",
    label: "Price",
    options: [
      "Under ₹10,000",
      "₹10,000 - ₹25,000",
      "₹25,000 - ₹50,000",
      "₹50,000 - ₹1,00,000",
      "₹1,00,000 - ₹2,50,000",
      "Above ₹2,50,000",
    ],
  },
  {
    id: "gender",
    label: "Gender",
    options: ["Women", "Men", "Unisex", "Kids"],
  },
  {
    id: "designStyle",
    label: "Design Style",
    options: ["Classic", "Contemporary", "Traditional", "Minimalist", "Modern", "Fusion", "Vintage"],
  },
  {
    id: "designTheme",
    label: "Design Theme",
    options: ["Floral", "Geometric", "Paisley", "Nature", "Temple", "Celestial", "Heart"],
  },
  {
    id: "occasion",
    label: "Occasion",
    options: ["Daily Wear", "Festive", "Wedding", "Party", "Office Wear", "Anniversary", "Gifting"],
  },
  {
    id: "brand",
    label: "Brand",
    options: ["Joyalukkas", "Jewels Ecstasy", "Ratna", "Veda", "Pride", "Apurva", "Li'l Joy"],
  },
  {
    id: "expressDelivery",
    label: "Express Delivery",
    options: ["Express Delivery Available"],
  },
  {
    id: "ringSize",
    label: "Ring Size",
    options: ["6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20"],
  },
  {
    id: "bangleSize",
    label: "Bangle Size",
    options: ["2.2", "2.4", "2.6", "2.8", "2.10"],
  },
  {
    id: "necklaceSize",
    label: "Necklace Size",
    options: ["14 Inch", "16 Inch", "18 Inch", "20 Inch", "22 Inch", "24 Inch"],
  },
  {
    id: "braceletLength",
    label: "Bracelet Length",
    options: ["6 Inch", "6.5 Inch", "7 Inch", "7.5 Inch", "8 Inch"],
  },
  {
    id: "chainLength",
    label: "Chain Length",
    options: ["16 Inch", "18 Inch", "20 Inch", "22 Inch", "24 Inch", "26 Inch"],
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
  initialCategories = DEFAULT_CATEGORIES,
  initialProducts = REFERENCE_PRODUCTS,
  activeCategorySlug = "all",
  initialSearchQuery = "",
  title,
}: JoyalukkasCategoryCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(activeCategorySlug);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearchQuery || "");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Joyalukkas 2-column filter state
  const [activeFilterTab, setActiveFilterTab] = useState<string>("productType");
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});
  const [tempFilters, setTempFilters] = useState<Record<string, string[]>>({});

  // Social share popup state
  const [activeShareProduct, setActiveShareProduct] = useState<string | null>(null);

  const openQuickView = useQuickViewOpener();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const categoryScrollRef = useRef<HTMLDivElement>(null);

  // Combined categories list for the horizontal quick-select strip
  const allCategories = useMemo(() => {
    const list: CatalogCategory[] = [...DEFAULT_CATEGORIES];
    if (initialCategories && initialCategories.length > 0) {
      for (const cat of initialCategories) {
        if (!list.some((c) => c.slug.toLowerCase() === cat.slug.toLowerCase())) {
          list.push(cat);
        }
      }
    }
    return list;
  }, [initialCategories]);

  const handleSelectCategory = (slug: string) => {
    if (selectedCategory === slug) {
      setSelectedCategory("all");
    } else {
      setSelectedCategory(slug);
    }
  };

  // Close social share capsule on click outside
  useEffect(() => {
    if (!activeShareProduct) return;
    const handleDocumentClick = (e: MouseEvent | TouchEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest?.("[data-share-container]")) {
        return;
      }
      setActiveShareProduct(null);
    };
    document.addEventListener("mousedown", handleDocumentClick);
    document.addEventListener("touchstart", handleDocumentClick);
    return () => {
      document.removeEventListener("mousedown", handleDocumentClick);
      document.removeEventListener("touchstart", handleDocumentClick);
    };
  }, [activeShareProduct]);

  const handleShare = (
    platform: "facebook" | "twitter" | "whatsapp" | "pinterest",
    product: CatalogProduct,
    e: React.MouseEvent,
  ) => {
    e.preventDefault();
    e.stopPropagation();

    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const cleanHref = product.href.startsWith("/") ? product.href : `/${product.href}`;
    const url = product.href.startsWith("http") ? product.href : `${origin}${cleanHref}`;
    const title = product.name;
    const cleanImg = product.image.startsWith("/") ? product.image : `/${product.image}`;
    const image = product.image.startsWith("http") ? product.image : `${origin}${cleanImg}`;

    let shareLink = "";
    switch (platform) {
      case "facebook":
        shareLink = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case "twitter":
        shareLink = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
        break;
      case "whatsapp":
        shareLink = `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`;
        break;
      case "pinterest":
        shareLink = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(image)}&description=${encodeURIComponent(title)}`;
        break;
    }

    if (shareLink && typeof window !== "undefined") {
      window.open(shareLink, "_blank", "noopener,noreferrer,width=600,height=500");
    }
    setActiveShareProduct(null);
  };

  // Sync category state if activeCategorySlug prop changes
  useEffect(() => {
    if (activeCategorySlug && activeCategorySlug !== selectedCategory) {
      setSelectedCategory(activeCategorySlug);
    }
  }, [activeCategorySlug]);

  // Sync initialSearchQuery if prop changes
  useEffect(() => {
    if (initialSearchQuery !== undefined && initialSearchQuery !== searchQuery) {
      setSearchQuery(initialSearchQuery);
    }
  }, [initialSearchQuery]);

  // Combine reference products (prioritizing Image 2 showcase designs) with initialProducts
  const allProducts = useMemo(() => {
    const list: CatalogProduct[] = [];
    const seen = new Set<string>();

    for (const ref of REFERENCE_PRODUCTS) {
      const key = ref.slug || ref.id;
      if (!seen.has(key)) {
        list.push(ref);
        seen.add(key);
      }
    }

    for (const p of initialProducts) {
      const key = p.slug || p.id;
      if (!seen.has(key)) {
        list.push(p);
        seen.add(key);
      }
    }

    return list;
  }, [initialProducts]);

  // Filter & sort products
  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    // Filter by Subcategory Carousel Pill if selected
    if (selectedCategory && selectedCategory !== "all") {
      const targetSlug = selectedCategory.toLowerCase();
      result = result.filter((p) => {
        const pCat = (p.category || "").toLowerCase();
        const pCatName = (p.categoryName || "").toLowerCase();
        const pName = (p.name || "").toLowerCase();
        const pSlug = (p.slug || "").toLowerCase();

        if (pCat === targetSlug || pCatName === targetSlug) return true;
        if (targetSlug === "earrings" && (pName.includes("earring") || pCat.includes("earring"))) return true;
        if (targetSlug === "pendants" && (pName.includes("pendant") || pCat.includes("pendant"))) return true;
        if (targetSlug === "rings" && (pName.includes("ring") || pCat.includes("ring"))) return true;
        if (targetSlug === "bangles" && (pName.includes("bangle") || pName.includes("bracelet") || pCat.includes("bangle"))) return true;
        if (targetSlug === "mangalsutra" && (pName.includes("mangalsutra") || pCat.includes("mangalsutra"))) return true;
        if (targetSlug === "necklaces" && (pName.includes("necklace") || pCat.includes("necklace"))) return true;
        if (targetSlug === "jewellery-sets" && (pName.includes("set") || pCat.includes("set"))) return true;
        if (targetSlug === "gold-coins" && (pName.includes("coin") || pCat.includes("coin"))) return true;

        return pCat.includes(targetSlug) || pName.includes(targetSlug) || pSlug.includes(targetSlug);
      });
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryName?.toLowerCase().includes(q) ||
          p.metal?.toLowerCase().includes(q),
      );
    }

    // 1. Product Type Filter
    const ptFilters = selectedFilters.productType || [];
    if (ptFilters.length > 0) {
      result = result.filter((p) => {
        return ptFilters.some((filterVal) => {
          const f = filterVal.toLowerCase().trim();
          const pCat = (p.category || "").toLowerCase();
          const pCatName = (p.categoryName || "").toLowerCase();
          const pName = (p.name || "").toLowerCase();

          if (pCat === f || pCatName === f) return true;
          if (f.startsWith(pCat) || pCat.startsWith(f)) return true;
          if (f.startsWith(pCatName) || pCatName.startsWith(f)) return true;
          const singularF = f.endsWith("s") ? f.slice(0, -1) : f;
          return pName.includes(f) || pName.includes(singularF);
        });
      });
    }

    // 2. Material Filter
    const matFilters = selectedFilters.material || [];
    if (matFilters.length > 0) {
      result = result.filter((p) => {
        return matFilters.some((mat) => {
          const m = mat.toLowerCase();
          return (
            (p.metal || "").toLowerCase().includes(m) ||
            p.name.toLowerCase().includes(m)
          );
        });
      });
    }

    // 3. Metal Filter
    const metalFilters = selectedFilters.metal || [];
    if (metalFilters.length > 0) {
      result = result.filter((p) => {
        return metalFilters.some((met) => {
          const m = met.toLowerCase();
          const purity = (p.purity || "").toLowerCase();
          const metal = (p.metal || "").toLowerCase();
          return (
            (purity && m.includes(purity)) ||
            (metal && m.includes(metal)) ||
            p.name.toLowerCase().includes(m)
          );
        });
      });
    }

    // 4. Metal Color Filter
    const colorFilters = selectedFilters.metalColor || [];
    if (colorFilters.length > 0) {
      result = result.filter((p) => {
        return colorFilters.some((col) => {
          const c = col.toLowerCase();
          return (
            (p.metal || "").toLowerCase().includes(c) ||
            p.name.toLowerCase().includes(c)
          );
        });
      });
    }

    // 5. Price Filter
    const priceFilters = selectedFilters.price || [];
    if (priceFilters.length > 0) {
      result = result.filter((p) => {
        return priceFilters.some((label) => {
          if (label === "Under ₹10,000") return p.price < 10000;
          if (label === "₹10,000 - ₹25,000") return p.price >= 10000 && p.price <= 25000;
          if (label === "₹25,000 - ₹50,000") return p.price >= 25000 && p.price <= 50000;
          if (label === "₹50,000 - ₹1,00,000") return p.price > 50000 && p.price <= 100000;
          if (label === "₹1,00,000 - ₹2,50,000") return p.price > 100000 && p.price <= 250000;
          if (label === "Above ₹2,50,000") return p.price > 250000;
          return true;
        });
      });
    }

    // 6. Gender Filter
    const genderFilters = selectedFilters.gender || [];
    if (genderFilters.length > 0) {
      result = result.filter((p) => {
        return genderFilters.some((g) => {
          const gen = g.toLowerCase();
          const pGen = (p.gender || "").toLowerCase();
          return pGen === gen || pGen === "unisex";
        });
      });
    }

    // 7. Express Delivery
    const deliveryFilters = selectedFilters.expressDelivery || [];
    if (deliveryFilters.length > 0) {
      result = result.filter((p) => p.badge === "Express Delivery");
    }

    // Sort
    if (sortBy === "price_asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price_desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "popularity") {
      result.sort((a, b) => (b.comparePrice ?? b.price) - (a.comparePrice ?? a.price));
    } else if (sortBy === "newest") {
      result.sort((a, b) => {
        const aNew = a.badge === "New" ? 1 : 0;
        const bNew = b.badge === "New" ? 1 : 0;
        return bNew - aNew;
      });
    }

    return result;
  }, [allProducts, selectedCategory, searchQuery, selectedFilters, sortBy]);

  const activeCategoryTitle = useMemo(() => {
    if (title) return title;
    if (searchQuery.trim()) return `Results for "${searchQuery}"`;
    if (!selectedCategory || selectedCategory === "all") return "Category";
    const found = allCategories.find(
      (c) => c.slug.toLowerCase() === selectedCategory.toLowerCase(),
    );
    return found ? found.name : "Category";
  }, [title, searchQuery, selectedCategory, allCategories]);

  // Total active filter count across all filter categories
  const activeFiltersCount = useMemo(() => {
    return Object.values(selectedFilters).reduce((acc, curr) => acc + curr.length, 0);
  }, [selectedFilters]);

  // Filter drawer handlers
  const handleOpenFilter = () => {
    setTempFilters(selectedFilters);
    setIsFilterOpen(true);
  };

  const toggleTempFilter = (groupId: string, optionValue: string) => {
    setTempFilters((prev) => {
      const current = prev[groupId] || [];
      const updated = current.includes(optionValue)
        ? current.filter((v) => v !== optionValue)
        : [...current, optionValue];
      if (updated.length === 0) {
        const next = { ...prev };
        delete next[groupId];
        return next;
      }
      return { ...prev, [groupId]: updated };
    });
  };

  const handleApplyFilter = () => {
    setSelectedFilters(tempFilters);
    setIsFilterOpen(false);
  };

  const handleClearAllTemp = () => {
    setTempFilters({});
  };

  const clearAllFilters = () => {
    setSelectedFilters({});
    setTempFilters({});
    setSelectedCategory("all");
    setSearchQuery("");
  };

  const currentTabConfig = useMemo(() => {
    return (
      JOYALUKKAS_FILTER_GROUPS.find((g) => g.id === activeFilterTab) ||
      JOYALUKKAS_FILTER_GROUPS[0]
    );
  }, [activeFilterTab]);

  return (
    <div className="w-full bg-[#FCFBF8] min-h-screen text-[#222222] select-none pb-24">




      {/* 3. Sort By & Filter By Split Bar (50/50) */}
      <div className="w-full sticky top-0 z-30 grid grid-cols-2 divide-x divide-[#E5D7C3] border-b border-[#E8DAC8] bg-[#FAF5EE] shadow-2xs">
        {/* Left: SORT BY */}
        <button
          type="button"
          onClick={() => setIsSortOpen(true)}
          className="flex items-center justify-center gap-1.5 py-3 px-2 text-center hover:bg-[#F3EADB] transition-colors focus:outline-none"
        >
          <span className="text-[11px] font-bold text-[#D32F2F] tracking-wider uppercase">
            SORT BY
          </span>
          <ArrowUpDown className="w-3.5 h-3.5 text-[#D32F2F]" />
          <span className="text-[11px] font-bold text-[#222] truncate max-w-[110px] sm:max-w-none uppercase">
            {SORT_LABELS[sortBy]}
          </span>
        </button>

        {/* Right: FILTER BY */}
        <button
          type="button"
          onClick={handleOpenFilter}
          className="flex items-center justify-center gap-1.5 py-3 px-2 text-center hover:bg-[#F3EADB] transition-colors focus:outline-none"
        >
          <span className="text-[11px] font-bold text-[#D32F2F] tracking-wider uppercase">
            FILTER BY
          </span>
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#D32F2F]" />
          {activeFiltersCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-[#D32F2F] text-white text-[9px] font-bold flex items-center justify-center">
              {activeFiltersCount}
            </span>
          )}
        </button>
      </div>

      {/* 3b. Joyalukkas Horizontal Category Selection Strip (Matching Reference Image 1) */}
      <div className="w-full bg-[#FAF5EE]/60 sm:bg-transparent border-b border-[#E8DAC8]/80 py-2.5 px-3 sm:px-4">
        <div
          ref={categoryScrollRef}
          className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar scroll-smooth"
        >
          {allCategories.map((cat) => {
            const isSelected =
              selectedCategory === cat.slug ||
              (!selectedCategory && cat.slug === "all");

            return (
              <button
                key={cat.id || cat.slug}
                type="button"
                onClick={() => handleSelectCategory(cat.slug)}
                className={cn(
                  "flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg border text-left shrink-0 transition-all cursor-pointer select-none",
                  isSelected
                    ? "bg-[#FFF6F5] border-[#D32F2F] text-[#D32F2F] ring-1 ring-[#D32F2F]/20 shadow-xs"
                    : "bg-white border-[#E5D7CB] text-[#222222] hover:border-[#C59B78] hover:bg-[#FAF6F0] shadow-2xs"
                )}
                aria-pressed={isSelected}
              >
                <div
                  className={cn(
                    "w-6 h-6 sm:w-7 sm:h-7 rounded-sm flex items-center justify-center shrink-0 overflow-hidden border",
                    isSelected
                      ? "border-[#E8B4AC] bg-[#FFEFEF]"
                      : "border-[#EAE0D5] bg-[#FAF5EE]"
                  )}
                >
                  <CategoryCardThumbnail
                    slug={cat.slug}
                    image={cat.image}
                    name={cat.name}
                  />
                </div>
                <span
                  className={cn(
                    "text-[12px] sm:text-[13px] whitespace-nowrap",
                    isSelected
                      ? "font-semibold text-[#D32F2F]"
                      : "font-medium text-[#2E2825]"
                  )}
                >
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Category Title & Live Design Count */}
      <div className="px-3.5 pt-3.5 pb-2 flex items-baseline justify-between">
        <h1 className="font-serif text-[22px] sm:text-[26px] text-[#222222] font-normal tracking-tight">
          {activeCategoryTitle}
          <span className="font-sans text-xs sm:text-sm text-[#666666] font-normal ml-2">
            ({filteredProducts.length} {filteredProducts.length === 1 ? "Design" : "Designs"})
          </span>
        </h1>
      </div>

      {/* 5. 2-Column Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3 px-2.5 sm:px-3">
          {filteredProducts.map((product) => {
            return (
              <div
                key={product.id || product.slug}
                className="bg-white rounded-md overflow-hidden flex flex-col group border border-[#EBE3D7]/70 shadow-2xs hover:shadow-xs transition-shadow"
              >
                {/* Image Container */}
                <div className="relative aspect-square w-full bg-[#F8F8F8] overflow-hidden flex items-center justify-center p-3">
                  {/* Top-Left Badges: Ribbon tag + Try-On pill matching Image 2 */}
                  <div className="absolute top-2 left-2 z-10 flex items-center gap-1.5 flex-wrap max-w-[85%]">
                    {/* Mint-Green "🏷️ New •" Tag Ribbon matching Joyalukkas Image 2 */}
                    {(product.badge === "New" || (!product.badge && product.metal === "Platinum")) && (
                      <div className="flex items-center gap-1 bg-gradient-to-r from-[#D8F8E1] via-[#D1F5EE] to-[#C9F3F2] border border-[#9DE0C1] text-[#145C32] font-semibold text-[9.5px] px-1.5 py-0.5 rounded-xs shadow-2xs">
                        <Tag className="w-2.5 h-2.5 text-[#145C32]" />
                        <span>New</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-white ml-0.5 border border-[#9DE0C1]/60 shrink-0" />
                      </div>
                    )}

                    {/* Best Seller Badge */}
                    {product.badge === "Best Seller" && (
                      <div className="flex items-center gap-1 bg-[#FFF8E1] border border-[#FFE082] text-[#B78103] text-[9.5px] font-semibold px-2 py-0.5 rounded-full shadow-2xs">
                        <Sparkles className="w-3 h-3 text-[#B78103]" />
                        <span>Best Seller</span>
                      </div>
                    )}

                    {/* Express Delivery Badge */}
                    {product.badge === "Express Delivery" && (
                      <div className="flex items-center gap-1 bg-[#E6F4EA] border border-[#BDE5C8] text-[#008A12] text-[9.5px] font-semibold px-1.5 py-0.5 rounded-xs shadow-2xs">
                        <Truck className="w-3 h-3 text-[#008A12]" />
                        <span>Express Delivery •</span>
                      </div>
                    )}

                    {/* + Try-On Pill Badge */}
                    {(product.hasTryOn || product.badge === "+ Try-On") && (
                      <div className="flex items-center gap-0.5 bg-white/95 border border-[#D5CBC0] text-[#222222] text-[9.5px] font-medium px-1.5 py-0.5 rounded-xs shadow-2xs">
                        <span className="font-bold text-[#8A1528] text-[10px] leading-none">+</span>
                        <span>Try-On</span>
                      </div>
                    )}
                  </div>

                  {/* Top-Right: Wishlist Heart */}
                  <JewelryWishlistHeart productId={product.id} />

                  {/* Main Product Image (Clickable to detail page) */}
                  <Link
                    href={product.href}
                    className="relative w-full h-full flex items-center justify-center focus:outline-none"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>

                  {/* Bottom-Right: Social Share Trigger & Popover matching Joyalukkas */}
                  <div
                    data-share-container
                    className="absolute bottom-1.5 right-1.5 z-20 flex items-center justify-end"
                  >
                    {activeShareProduct === (product.id || product.slug) ? (
                      <div
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                        }}
                        className="flex items-center gap-1.5 bg-white/98 rounded-full shadow-[0_3px_14px_rgba(0,0,0,0.22)] border border-[#ECECEC] px-2 py-1 animate-in fade-in zoom-in-95 duration-150"
                      >
                        {/* Facebook (Blue) */}
                        <button
                          type="button"
                          onClick={(e) => handleShare("facebook", product, e)}
                          className="w-6 h-6 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:scale-115 active:scale-95 transition-transform shadow-2xs focus:outline-none cursor-pointer"
                          title="Share on Facebook"
                          aria-label="Share on Facebook"
                        >
                          <FacebookGlyph className="w-3.5 h-3.5 fill-white" />
                        </button>

                        {/* X / Twitter (Black) */}
                        <button
                          type="button"
                          onClick={(e) => handleShare("twitter", product, e)}
                          className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center hover:scale-115 active:scale-95 transition-transform shadow-2xs focus:outline-none cursor-pointer"
                          title="Share on X"
                          aria-label="Share on X"
                        >
                          <XGlyph className="w-3 h-3 fill-white" />
                        </button>

                        {/* WhatsApp (Green) */}
                        <button
                          type="button"
                          onClick={(e) => handleShare("whatsapp", product, e)}
                          className="w-6 h-6 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-115 active:scale-95 transition-transform shadow-2xs focus:outline-none cursor-pointer"
                          title="Share on WhatsApp"
                          aria-label="Share on WhatsApp"
                        >
                          <WhatsAppGlyph className="w-3.5 h-3.5 fill-white" />
                        </button>

                        {/* Pinterest (Red) */}
                        <button
                          type="button"
                          onClick={(e) => handleShare("pinterest", product, e)}
                          className="w-6 h-6 rounded-full bg-[#BD081C] text-white flex items-center justify-center hover:scale-115 active:scale-95 transition-transform shadow-2xs focus:outline-none cursor-pointer"
                          title="Share on Pinterest"
                          aria-label="Share on Pinterest"
                        >
                          <PinterestGlyph className="w-3.5 h-3.5 fill-white" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setActiveShareProduct(product.id || product.slug);
                        }}
                        aria-label={`Share ${product.name}`}
                        className="p-1 rounded text-[#71717A] hover:text-[#8A1528] bg-white/70 hover:bg-white backdrop-blur-xs transition-colors focus:outline-none shadow-2xs"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Card Meta */}
                <div className="pt-2 pb-2.5 px-2 flex flex-col flex-1 justify-between">
                  <div>
                    {/* Price Row */}
                    <div className="flex items-baseline gap-1.5 leading-none">
                      <span className="font-sans text-[13.5px] sm:text-[14.5px] font-bold text-black tracking-tight">
                        {product.priceFormatted}
                      </span>
                      {product.comparePriceFormatted && (
                        <span className="font-sans text-[11px] text-[#71717A] line-through font-normal">
                          {product.comparePriceFormatted}
                        </span>
                      )}
                    </div>

                    {/* Discount / Offer Row */}
                    <div className="flex items-center text-[10.5px] font-bold text-[#008A12] leading-tight mt-1">
                      <span>50% Off</span>
                      <span className="font-normal text-[#1B5E20] ml-1">on Making Value</span>
                    </div>

                    {/* Product Title (2 lines wrap matching Image 2) */}
                    <Link
                      href={product.href}
                      className="mt-1 block font-sans text-[12px] sm:text-[12.5px] text-[#27272A] font-normal line-clamp-2 leading-snug min-h-[2.5em] hover:text-[#8A1528] transition-colors"
                      title={product.name}
                    >
                      {product.name}
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 px-4">
          <p className="text-sm font-semibold text-[#555]">No jewellery found matching these filters.</p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="mt-3 px-4 py-2 bg-[#8A1528] text-white text-xs font-bold rounded-md hover:bg-[#6E1120]"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* 7. Sort By Bottom Drawer */}
      {isSortOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-2xs animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white rounded-t-xl overflow-hidden shadow-2xl animate-in slide-in-from-bottom duration-200">
            {/* Header */}
            <div className="px-4 py-3 bg-[#FAF5EE] border-b border-[#E8DAC8] flex items-center justify-between">
              <span className="text-xs font-bold text-[#8A1528] tracking-wider uppercase">
                Sort Designs By
              </span>
              <button
                type="button"
                onClick={() => setIsSortOpen(false)}
                className="p-1 text-[#666] hover:text-black"
                aria-label="Close sort"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Options */}
            <div className="p-2 divide-y divide-[#F0EAE2]">
              {(
                [
                  ["best_match", "Best Match"],
                  ["newest", "New Arrivals"],
                  ["price_asc", "Price: Low to High"],
                  ["price_desc", "Price: High to Low"],
                  ["popularity", "Most Popular"],
                ] as const
              ).map(([key, label]) => {
                const isSelected = sortBy === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setSortBy(key);
                      setIsSortOpen(false);
                    }}
                    className="w-full flex items-center justify-between py-3 px-4 text-xs font-medium text-left hover:bg-[#FAF5EE] transition-colors"
                  >
                    <span className={cn(isSelected ? "font-bold text-[#8A1528]" : "text-[#333]")}>
                      {label}
                    </span>
                    {isSelected && <Check className="w-4 h-4 text-[#8A1528]" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 8. Joyalukkas Split-Sidebar Filter By Modal */}
      {isFilterOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-2xs animate-in fade-in duration-200"
          onClick={() => setIsFilterOpen(false)}
        >
          <div
            className="w-full max-w-[420px] bg-white rounded-md shadow-2xl flex flex-col h-[580px] max-h-[88vh] overflow-hidden border border-[#E5E0D8] animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-4 py-3 bg-white border-b border-[#E8DAC8]/80 flex items-center justify-between shrink-0">
              <h2 className="text-[17px] font-bold text-[#1F2937] tracking-tight">
                Filter By
              </h2>
              <button
                type="button"
                onClick={handleClearAllTemp}
                className="text-[13px] font-semibold text-[#C93544] hover:text-[#9E1B2C] transition-colors"
              >
                Clear All
              </button>
            </div>

            {/* Split Modal Body */}
            <div className="flex-1 flex overflow-hidden min-h-0">
              {/* Left Column: Filter Group Tabs */}
              <div className="w-[38%] min-w-[130px] sm:min-w-[145px] bg-[#FAF5EE] border-r border-[#EFE8DF] overflow-y-auto scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {JOYALUKKAS_FILTER_GROUPS.map((group) => {
                  const isTabActive = activeFilterTab === group.id;
                  const groupSelections = tempFilters[group.id] || [];
                  const hasSelections = groupSelections.length > 0;

                  return (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => setActiveFilterTab(group.id)}
                      className={cn(
                        "w-full py-2.5 px-3 text-left text-[12px] sm:text-[12.5px] border-b border-[#EFE8DF]/60 transition-colors flex items-center justify-between",
                        isTabActive
                          ? "bg-[#F0DEC8] font-bold text-[#111111]"
                          : "text-[#4B5563] hover:bg-[#F3EADB] font-normal",
                      )}
                    >
                      <span className="truncate pr-1">{group.label}</span>
                      {hasSelections && (
                        <span className="text-[10px] font-bold text-[#C93544] bg-[#FFE5E8] px-1.5 py-0.2 rounded-full shrink-0">
                          {groupSelections.length}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Right Column: Checkbox Options for Selected Tab */}
              <div className="w-[62%] bg-white overflow-y-auto p-2 sm:p-2.5">
                <div className="space-y-0.5">
                  {currentTabConfig.options.map((option) => {
                    const isChecked = (tempFilters[currentTabConfig.id] || []).includes(option);

                    return (
                      <label
                        key={option}
                        className="flex items-center gap-2.5 py-2.5 px-2 rounded hover:bg-[#FAF8F5] cursor-pointer group transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleTempFilter(currentTabConfig.id, option)}
                          className="sr-only"
                        />
                        <div
                          className={cn(
                            "w-4 h-4 rounded-[2px] border flex items-center justify-center shrink-0 transition-all",
                            isChecked
                              ? "bg-[#C93544] border-[#C93544] text-white shadow-2xs"
                              : "border-[#CCCCCC] bg-white group-hover:border-[#999999]",
                          )}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span
                          className={cn(
                            "text-[12.5px] sm:text-[13px] leading-tight select-none",
                            isChecked ? "text-[#111111] font-medium" : "text-[#333333]",
                          )}
                        >
                          {option}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Fixed Bottom Action Bar */}
            <div className="p-3 bg-white border-t border-[#E8DAC8]/80 flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setIsFilterOpen(false)}
                className="w-1/2 py-2 rounded-[3px] border border-[#C93544] text-[#C93544] bg-white hover:bg-[#FFF5F5] font-medium text-[13px] tracking-wide transition-colors"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleApplyFilter}
                className="w-1/2 py-2 rounded-[3px] bg-[#C93544] hover:bg-[#A82533] text-white font-medium text-[13px] tracking-wide transition-colors shadow-2xs"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
