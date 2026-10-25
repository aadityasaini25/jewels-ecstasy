"use client";

import { useState, useEffect, useRef, FormEvent } from "react";
import Link from "@/components/language/link";
import { usePathname, useRouter } from "@/hooks/use-locale-navigation";
import { type Locale } from "@/config/i18n.config";
import { AppImage } from "@/components/ui/app-image";
import {
  Search,
  Store,
  Phone,
  User,
  Heart,
  ShoppingBag,
  X,
  ChevronDown,
  ShieldCheck,
  Award,
  Layers,
  ArrowRight,
  Sparkles,
  Gem,
  Gift,
  Clock,
  Check,
  MapPin,
  Menu,
  Package,
  LogOut,
  LayoutDashboard,
  Truck,
  Calendar,
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/hooks/use-cart";
import { useWishlist } from "@/hooks/use-wishlist";
import { useMobileMenu } from "@/stores/mobile-menu";
import { getRoleDashboardPath } from "@/lib/access/role-dashboard";
import { FlagIcon } from "@/components/ui/flag-icon";
import { JoyalukkasSearchBar } from "@/components/search/joyalukkas-search-bar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { signOutAndReload } from "@/lib/auth/auth-client";

interface JewelsEcstasyHeaderProps {
  locale: Locale;
  menuItems?: any[];
  megaMenuItems?: any[];
  linkedMenus?: Record<string, any>;
  headerSettings?: any;
  initialCategories?: any[];
  initialCollections?: any[];
}

const SEARCH_CATEGORIES = [
  { label: "All Categories", value: "all" },
  { label: "Gold Jewellery", value: "gold-jewellery" },
  { label: "Diamond Jewellery", value: "diamond-jewellery" },
  { label: "Earrings", value: "earrings" },
  { label: "Pendants & Necklaces", value: "necklaces" },
  { label: "Rings & Solitaires", value: "rings" },
  { label: "Mangalsutra", value: "mangalsutra" },
  { label: "Bangles & Bracelets", value: "bangles-bracelets" },
  { label: "Gold Coins & Bars", value: "gold-coins" },
];

const MOBILE_MENU_CATEGORIES = [
  {
    name: "Rings",
    href: "/categories/rings",
    subcategories: [
      { name: "All Rings", href: "/categories/rings" },
      { name: "Engagement Rings", href: "/categories/rings?style=engagement" },
      { name: "Solitaire Rings", href: "/categories/rings?style=solitaire" },
      { name: "Wedding Rings", href: "/categories/rings?style=wedding" },
      { name: "Men's Rings", href: "/categories/rings?style=mens" },
      { name: "Ladies Rings", href: "/categories/rings?style=ladies" },
    ],
  },
  {
    name: "Necklaces",
    href: "/categories/necklaces",
    subcategories: [
      { name: "All Necklaces", href: "/categories/necklaces" },
      { name: "Chain Necklaces", href: "/categories/necklaces?style=chain" },
      { name: "Pendent Necklaces", href: "/categories/necklaces?style=pendent" },
      { name: "Tennis Necklaces", href: "/categories/necklaces?style=tennis" },
    ],
  },
  {
    name: "Earrings",
    href: "/categories/earrings",
    subcategories: [
      { name: "All Earrings", href: "/categories/earrings" },
      { name: "Stud Earrings", href: "/categories/earrings?style=studs" },
      { name: "Hoop Earrings", href: "/categories/earrings?style=hoop" },
      { name: "Drop & Dangle Earrings", href: "/categories/earrings?style=drops" },
      { name: "Ear Cuffs & Climbers", href: "/categories/earrings?style=cuffs" },
    ],
  },
  {
    name: "Bracelets",
    href: "/categories/bracelets",
    subcategories: [
      { name: "All Bracelets", href: "/categories/bracelets" },
      { name: "Tennis Bracelets", href: "/categories/bracelets?style=tennis" },
      { name: "Fashion Bracelets", href: "/categories/bracelets?style=fashion" },
    ],
  },
  {
    name: "Pendants",
    href: "/categories/pendants",
    subcategories: [
      { name: "All Pendants", href: "/categories/pendants" },
      { name: "Solitaire Pendants", href: "/categories/pendants?style=solitaire" },
      { name: "Hearts & love Pendants", href: "/categories/pendants?style=heart" },
      { name: "Religious Symbol Pendants", href: "/categories/pendants?style=religious" },
      { name: "Initial Pendants", href: "/categories/pendants?style=initial" },
    ],
  },
];

interface NavDropdownItem {
  label: string;
  href: string;
}

interface NavCategoryConfig {
  key: string;
  name: string;
  href: string;
  align?: "left" | "right";
  leftColumn: {
    style: {
      title: string;
      items: NavDropdownItem[];
    };
    metal: {
      title: string;
      items: NavDropdownItem[];
    };
  };
  rightColumn: {
    price: {
      title: string;
      items: NavDropdownItem[];
    };
    newArrivalsHref: string;
  };
}

const ORRA_NAV_CATEGORIES: NavCategoryConfig[] = [
  {
    key: "rings",
    name: "RINGS",
    href: "/categories/rings",
    align: "left",
    leftColumn: {
      style: {
        title: "SUB PRODUCTS",
        items: [
          { label: "Engagement Rings", href: "/categories/rings?style=engagement" },
          { label: "Solitaire Rings", href: "/categories/rings?style=solitaire" },
          { label: "Wedding Rings", href: "/categories/rings?style=wedding" },
          { label: "Men's Rings", href: "/categories/rings?style=mens" },
          { label: "Ladies Rings", href: "/categories/rings?style=ladies" },
        ],
      },
      metal: {
        title: "SHOP BY METAL",
        items: [
          { label: "Yellow Gold", href: "/categories/rings?metal=yellow-gold" },
          { label: "Rose Gold", href: "/categories/rings?metal=rose-gold" },
          { label: "White Gold", href: "/categories/rings?metal=white-gold" },
          { label: "Platinum", href: "/categories/rings?metal=platinum" },
        ],
      },
    },
    rightColumn: {
      price: {
        title: "SHOP BY PRICE",
        items: [
          { label: "Below ₹20k", href: "/categories/rings?maxPrice=20000" },
          { label: "₹20k - ₹50k", href: "/categories/rings?minPrice=20000&maxPrice=50000" },
          { label: "₹50k - ₹75k", href: "/categories/rings?minPrice=50000&maxPrice=75000" },
          { label: "₹75k - ₹1L", href: "/categories/rings?minPrice=75000&maxPrice=100000" },
          { label: "Above ₹1L", href: "/categories/rings?minPrice=100000" },
        ],
      },
      newArrivalsHref: "/categories/rings?sort=newest",
    },
  },
  {
    key: "necklaces",
    name: "NECKLACES",
    href: "/categories/necklaces",
    align: "left",
    leftColumn: {
      style: {
        title: "SUB PRODUCTS",
        items: [
          { label: "Chain Necklaces", href: "/categories/necklaces?style=chain" },
          { label: "Pendent Necklaces", href: "/categories/necklaces?style=pendent" },
          { label: "Tennis Necklaces", href: "/categories/necklaces?style=tennis" },
        ],
      },
      metal: {
        title: "SHOP BY METAL",
        items: [
          { label: "Yellow Gold", href: "/categories/necklaces?metal=yellow-gold" },
          { label: "Rose Gold", href: "/categories/necklaces?metal=rose-gold" },
          { label: "White Gold", href: "/categories/necklaces?metal=white-gold" },
        ],
      },
    },
    rightColumn: {
      price: {
        title: "SHOP BY PRICE",
        items: [
          { label: "Below ₹20k", href: "/categories/necklaces?maxPrice=20000" },
          { label: "₹20k - ₹50k", href: "/categories/necklaces?minPrice=20000&maxPrice=50000" },
          { label: "₹50k - ₹75k", href: "/categories/necklaces?minPrice=50000&maxPrice=75000" },
          { label: "₹75k - ₹1L", href: "/categories/necklaces?minPrice=75000&maxPrice=100000" },
          { label: "Above ₹1L", href: "/categories/necklaces?minPrice=100000" },
        ],
      },
      newArrivalsHref: "/categories/necklaces?sort=newest",
    },
  },
  {
    key: "earrings",
    name: "EARRINGS",
    href: "/categories/earrings",
    align: "left",
    leftColumn: {
      style: {
        title: "SUB PRODUCTS",
        items: [
          { label: "Stud Earrings", href: "/categories/earrings?style=studs" },
          { label: "Hoop Earrings", href: "/categories/earrings?style=hoop" },
          { label: "Drop & Dangle Earrings", href: "/categories/earrings?style=drops" },
          { label: "Ear Cuffs & Climbers", href: "/categories/earrings?style=cuffs" },
        ],
      },
      metal: {
        title: "SHOP BY METAL",
        items: [
          { label: "Yellow Gold", href: "/categories/earrings?metal=yellow-gold" },
          { label: "Rose Gold", href: "/categories/earrings?metal=rose-gold" },
          { label: "White Gold", href: "/categories/earrings?metal=white-gold" },
        ],
      },
    },
    rightColumn: {
      price: {
        title: "SHOP BY PRICE",
        items: [
          { label: "Below ₹20k", href: "/categories/earrings?maxPrice=20000" },
          { label: "₹20k - ₹50k", href: "/categories/earrings?minPrice=20000&maxPrice=50000" },
          { label: "₹50k - ₹75k", href: "/categories/earrings?minPrice=50000&maxPrice=75000" },
          { label: "₹75k - ₹1L", href: "/categories/earrings?minPrice=75000&maxPrice=100000" },
          { label: "Above ₹1L", href: "/categories/earrings?minPrice=100000" },
        ],
      },
      newArrivalsHref: "/categories/earrings?sort=newest",
    },
  },
  {
    key: "bracelets",
    name: "BRACELETS",
    href: "/categories/bracelets",
    align: "right",
    leftColumn: {
      style: {
        title: "SUB PRODUCTS",
        items: [
          { label: "Tennis Bracelets", href: "/categories/bracelets?style=tennis" },
          { label: "Fashion Bracelets", href: "/categories/bracelets?style=fashion" },
        ],
      },
      metal: {
        title: "SHOP BY METAL",
        items: [
          { label: "Yellow Gold", href: "/categories/bracelets?metal=yellow-gold" },
          { label: "Rose Gold", href: "/categories/bracelets?metal=rose-gold" },
          { label: "White Gold", href: "/categories/bracelets?metal=white-gold" },
        ],
      },
    },
    rightColumn: {
      price: {
        title: "SHOP BY PRICE",
        items: [
          { label: "Below ₹20k", href: "/categories/bracelets?maxPrice=20000" },
          { label: "₹20k - ₹50k", href: "/categories/bracelets?minPrice=20000&maxPrice=50000" },
          { label: "₹50k - ₹75k", href: "/categories/bracelets?minPrice=50000&maxPrice=75000" },
          { label: "₹75k - ₹1L", href: "/categories/bracelets?minPrice=75000&maxPrice=100000" },
          { label: "Above ₹1L", href: "/categories/bracelets?minPrice=100000" },
        ],
      },
      newArrivalsHref: "/categories/bracelets?sort=newest",
    },
  },
  {
    key: "pendants",
    name: "PENDANTS",
    href: "/categories/pendants",
    align: "right",
    leftColumn: {
      style: {
        title: "SUB PRODUCTS",
        items: [
          { label: "Solitaire Pendants", href: "/categories/pendants?style=solitaire" },
          { label: "Hearts & love Pendants", href: "/categories/pendants?style=heart" },
          { label: "Religious Symbol Pendants", href: "/categories/pendants?style=religious" },
          { label: "Initial Pendants", href: "/categories/pendants?style=initial" },
        ],
      },
      metal: {
        title: "SHOP BY METAL",
        items: [
          { label: "Yellow Gold", href: "/categories/pendants?metal=yellow-gold" },
          { label: "Rose Gold", href: "/categories/pendants?metal=rose-gold" },
          { label: "White Gold", href: "/categories/pendants?metal=white-gold" },
        ],
      },
    },
    rightColumn: {
      price: {
        title: "SHOP BY PRICE",
        items: [
          { label: "Below ₹20k", href: "/categories/pendants?maxPrice=20000" },
          { label: "₹20k - ₹50k", href: "/categories/pendants?minPrice=20000&maxPrice=50000" },
          { label: "₹50k - ₹75k", href: "/categories/pendants?minPrice=50000&maxPrice=75000" },
          { label: "₹75k - ₹1L", href: "/categories/pendants?minPrice=75000&maxPrice=100000" },
          { label: "Above ₹1L", href: "/categories/pendants?minPrice=100000" },
        ],
      },
      newArrivalsHref: "/categories/pendants?sort=newest",
    },
  },
];

export function JewelsEcstasyHeader({
  locale,
}: JewelsEcstasyHeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { user } = useAuth();
  const { totalItems } = useCart();
  const { items: wishlistItems } = useWishlist();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSearchCategory, setSelectedSearchCategory] = useState("all");
  const mobileMenuOpen = useMobileMenu((state) => state.isOpen);
  const setMobileMenuOpen = useMobileMenu((state) => state.setOpen);
  const [goldRateOpen, setGoldRateOpen] = useState(false);
  const [goldSchemeOpen, setGoldSchemeOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  // Desktop hover megamenu states
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const wishlistCount = wishlistItems ? wishlistItems.length : 0;
  const cartCount = totalItems || 0;

  const handleDropdownEnter = (menuKey: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setActiveDropdown(menuKey);
  };

  const handleDropdownLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      let targetUrl = `/products?search=${encodeURIComponent(searchQuery.trim())}`;
      if (selectedSearchCategory && selectedSearchCategory !== "all") {
        targetUrl = `/categories/${selectedSearchCategory}?search=${encodeURIComponent(searchQuery.trim())}`;
      }
      router.push(targetUrl);
      setMobileMenuOpen(false);
    }
  };

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Shared by the desktop announcement-bar selector and the mobile pill.
  const countryMenuItems = (
    <>
      <DropdownMenuItem className="text-xs py-2 px-3 cursor-pointer flex items-center justify-between font-semibold text-[#61101E] bg-[#F9EFE6]/60 rounded">
        <span className="flex items-center gap-2">
          <FlagIcon countryCode="in" size={16} className="rounded-full shadow-2xs" />
          <span>India (₹ INR)</span>
        </span>
        <Check className="w-3.5 h-3.5 text-[#61101E]" />
      </DropdownMenuItem>
      <DropdownMenuItem className="text-xs py-2 px-3 cursor-pointer flex items-center gap-2 hover:bg-[#F9EFE6] rounded transition-colors">
        <FlagIcon countryCode="ae" size={16} className="rounded-full shadow-2xs" />
        <span>UAE (AED)</span>
      </DropdownMenuItem>
      <DropdownMenuItem className="text-xs py-2 px-3 cursor-pointer flex items-center gap-2 hover:bg-[#F9EFE6] rounded transition-colors">
        <FlagIcon countryCode="us" size={16} className="rounded-full shadow-2xs" />
        <span>USA ($ USD)</span>
      </DropdownMenuItem>
      <DropdownMenuItem className="text-xs py-2 px-3 cursor-pointer flex items-center gap-2 hover:bg-[#F9EFE6] rounded transition-colors">
        <FlagIcon countryCode="gb" size={16} className="rounded-full shadow-2xs" />
        <span>UK (£ GBP)</span>
      </DropdownMenuItem>
    </>
  );

  return (
    <header className="w-full bg-white sticky top-0 z-50 select-none shadow-[0_2px_12px_rgba(0,0,0,0.04)] font-sans">
      {/* ============================================================ */}
      {/* ROW 1: MINIMAL MAIN HEADER (White, Height ~76-80px)          */}
      {/* Logo (Left) | Search Bar (Center) | Utility Icons (Right)    */}
      {/* ============================================================ */}
      <div className="w-full bg-white border-b border-[#F0EBE1] h-[78px] sm:h-[84px] flex items-center">
        {/* MOBILE TOP ROW (<768px) */}
        <div className="md:hidden w-full flex items-center justify-between gap-3 px-3 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="-ml-1 p-1 text-[#27272A] hover:bg-[#F3F4F6] rounded-md transition-colors shrink-0"
              aria-label="Open navigation menu"
            >
              <Menu className="w-[22px] h-[22px] stroke-[1.6]" />
            </button>
            <Link href="/" className="block shrink min-w-0" aria-label="Jewels Ecstasy — Home">
              <img
                src="/images/je-logo.webp"
                alt="Jewels Ecstasy Logo"
                width={2172}
                height={724}
                className="block h-[42px] min-[390px]:h-[48px] w-auto max-w-[150px] min-[390px]:max-w-[170px] object-contain"
              />
            </Link>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Mobile Country / Currency Selector (India) */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="p-1 flex items-center gap-1 text-[#27272A] hover:text-[#740D20] transition-colors cursor-pointer"
                  aria-label="Select Country and Currency"
                >
                  <FlagIcon countryCode="in" size={15} className="rounded-full shadow-2xs" />
                  <ChevronDown className="w-2.5 h-2.5 text-[#666666]" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-white border border-[#EADBCC] shadow-lg rounded-md p-1 z-50">
                {countryMenuItems}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              href="/contact"
              className="p-1 text-[#27272A] hover:text-[#740D20] transition-colors"
              aria-label="Store Locator"
            >
              <MapPin className="w-[20px] h-[20px] stroke-[1.6]" />
            </Link>

            <Link
              href="/account/wishlist"
              className="relative p-1 text-[#27272A] hover:text-[#740D20] transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-[21px] h-[21px] stroke-[1.5]" />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 h-4 min-w-4 px-1 rounded-full bg-[#740D20] text-white text-[9px] font-bold flex items-center justify-center border border-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              className="relative p-1 text-[#27272A] hover:text-[#740D20] transition-colors"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-[21px] h-[21px] stroke-[1.5]" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 h-4 min-w-4 px-1 rounded-full bg-[#740D20] text-white text-[9px] font-bold flex items-center justify-center border border-white">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* DESKTOP ROW (>=768px) */}
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 hidden md:flex items-center justify-between gap-6 lg:gap-8 min-w-0">
          {/* LEFT: BRAND LOGO (Jewels Ecstasy Luxury Logo) */}
          <Link
            href="/"
            className="flex items-center shrink-0 transition-transform duration-200 hover:scale-[1.02]"
            aria-label="Jewels Ecstasy — Home"
          >
            <img
              src="/images/je-logo.webp"
              alt="Jewels Ecstasy Logo"
              width={2172}
              height={724}
              className="h-[52px] sm:h-[58px] lg:h-[64px] w-auto max-w-[180px] lg:max-w-[210px] object-contain"
            />
          </Link>

          {/* CENTER: CLEAN SEARCH BAR (~450-480px wide, height 44px, rounded-lg, thin border) */}
          <div className="flex-1 max-w-[460px] xl:max-w-[490px] mx-auto">
            <JoyalukkasSearchBar
              variant="header-desktop"
              placeholder="Search for 22KT Gold, Solitaire Diamonds, Bridal Sets..."
            />
          </div>

          {/* RIGHT: UTILITY ICONS (India Currency/Country, Stores, Account, Wishlist, Bag) */}
          <div className="flex items-center gap-5 lg:gap-6 shrink-0 text-[#27272A]">
            {/* Country / Currency Selector (India section in header) */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex items-center gap-1.5 text-[#27272A] hover:text-[#740D20] transition-colors cursor-pointer text-xs font-semibold py-1 px-2 rounded-md hover:bg-[#F9F6F0]"
                  aria-label="Select Country and Currency"
                >
                  <FlagIcon countryCode="in" size={15} className="rounded-full shadow-2xs shrink-0" />
                  <span className="tracking-wide">India (₹ INR)</span>
                  <ChevronDown className="w-3 h-3 text-[#666666]" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-white border border-[#EADBCC] shadow-lg rounded-md p-1 z-50">
                {countryMenuItems}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* 1. Store Locator with Pin Icon and Label */}
            <Link
              href="/contact"
              className="flex items-center gap-1.5 text-[#27272A] hover:text-[#740D20] transition-colors group cursor-pointer"
              aria-label="Stores"
            >
              <MapPin className="w-[19px] h-[19px] stroke-[1.8] group-hover:scale-105 transition-transform text-[#27272A]" />
              <span className="text-xs font-semibold tracking-wider uppercase">Stores</span>
            </Link>

            {/* 2. Account Button with User Outline Icon */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex items-center justify-center text-[#27272A] hover:text-[#740D20] transition-colors group cursor-pointer outline-hidden p-1"
                  aria-label="User Account"
                >
                  <User className="w-[23px] h-[23px] stroke-[1.5] group-hover:scale-105 transition-transform text-[#27272A]" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-60 bg-[#FFFDF9] border border-[#D8C5A8] p-2 shadow-2xl rounded-lg text-[#2A1B14] z-50">
                {user ? (
                  <>
                    <div className="px-3 py-2 bg-gradient-to-r from-[#F9EFE6] to-[#FCF8F2] rounded-md border border-[#EADBCC] mb-2">
                      <p className="text-xs font-serif font-bold text-[#4A0B16] truncate">
                        {user.name || "Customer"}
                      </p>
                      <p className="text-[11px] text-[#7A6757] truncate font-sans">
                        {user.email}
                      </p>
                    </div>
                    <DropdownMenuItem asChild>
                      <Link href="/account" className="text-xs py-2 px-3 hover:bg-[#F5EADB] rounded cursor-pointer font-medium">
                        My Account & Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/account/orders" className="text-xs py-2 px-3 hover:bg-[#F5EADB] rounded cursor-pointer font-medium">
                        Order History & Tracking
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/account/wishlist" className="text-xs py-2 px-3 hover:bg-[#F5EADB] rounded cursor-pointer font-medium">
                        My Saved Wishlist
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-[#E8DAC8] my-1" />
                    <DropdownMenuItem
                      onClick={() => setGoldSchemeOpen(true)}
                      className="text-xs py-2 px-3 hover:bg-[#F5EADB] rounded cursor-pointer font-medium text-[#A16207]"
                    >
                      Smart Invest Gold Scheme
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-[#E8DAC8] my-1" />
                    <DropdownMenuItem
                      onClick={() => signOutAndReload(locale)}
                      className="text-xs py-2 px-3 text-[#A81D33] hover:bg-rose-50 rounded cursor-pointer font-semibold"
                    >
                      Sign Out
                    </DropdownMenuItem>
                  </>
                ) : (
                  <>
                    <div className="p-2 mb-1 text-center bg-gradient-to-b from-[#FAF3EA] to-[#F5ECE0] rounded border border-[#E8DAC8]">
                      <p className="text-[11px] text-[#735A47] mb-2 font-medium">
                        Sign in to access your orders, wishlist & gold scheme.
                      </p>
                      <Link
                        href="/login"
                        className="block w-full py-1.5 px-3 bg-[#740D20] hover:bg-[#5E0A1A] text-white rounded text-xs font-bold transition-colors shadow-2xs"
                      >
                        Sign In
                      </Link>
                    </div>
                    <DropdownMenuItem asChild>
                      <Link href="/register" className="text-xs py-2 px-3 hover:bg-[#F5EADB] rounded cursor-pointer font-medium">
                        Create New Account
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => setGoldSchemeOpen(true)}
                      className="text-xs py-2 px-3 hover:bg-[#F5EADB] rounded cursor-pointer font-medium text-[#A16207]"
                    >
                      Smart Invest Gold Scheme
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/contact" className="text-xs py-2 px-3 hover:bg-[#F5EADB] rounded cursor-pointer font-medium">
                        Store Locator & Helpdesk
                      </Link>
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* 3. Wishlist Button with Heart Outline Icon */}
            <Link
              href="/account/wishlist"
              className="relative p-1 text-[#27272A] hover:text-[#740D20] transition-colors group"
              aria-label="Wishlist"
            >
              <Heart className="w-[23px] h-[23px] stroke-[1.5] group-hover:scale-105 transition-transform text-[#27272A]" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-2 h-4 min-w-4 px-1 rounded-full bg-[#740D20] text-white text-[9px] font-bold flex items-center justify-center border border-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* 4. Bag Button with Shopping Bag Outline Icon */}
            <Link
              href="/cart"
              className="relative p-1 text-[#27272A] hover:text-[#740D20] transition-colors group"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-[23px] h-[23px] stroke-[1.5] group-hover:scale-105 transition-transform text-[#27272A]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 h-4 min-w-4 px-1 rounded-full bg-[#740D20] text-white text-[9px] font-bold flex items-center justify-center border border-white">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* MOBILE EXPANDED SEARCH BAR (<768px) */}
      <div className="md:hidden px-3 py-2 bg-white border-b border-[#F0EBE1]">
        <JoyalukkasSearchBar
          variant="header-mobile"
          placeholder="Search for Diamond Jewellery, Gold..."
        />
      </div>

      {/* ============================================================ */}
      {/* ROW 2: HORIZONTAL NAVIGATION BAR (Beige #F3E2CC, Height ~42px)*/}
      {/* Inspired by ORRA navigation row: compact uppercase text      */}
      {/* ============================================================ */}
      {/* ============================================================ */}
      {/* ROW 2: HORIZONTAL NAVIGATION BAR (Beige #F6E7D6, Height ~42px)*/}
      {/* Exact ORRA navigation row with 2-column floating dropdowns    */}
      {/* ============================================================ */}
      <nav className="w-full bg-[#F6E7D6] border-b border-[#E7D6C3] hidden md:block">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-[42px] flex items-center justify-center whitespace-nowrap">
          {/* Centered Navigation Links */}
          <div className="flex items-center justify-center gap-6 lg:gap-7 xl:gap-8 text-[12px] xl:text-[12.5px] font-semibold tracking-wider uppercase">
            {ORRA_NAV_CATEGORIES.map((item) => (
              <div
                key={item.key}
                className="relative h-[42px] flex items-center group"
                onMouseEnter={() => handleDropdownEnter(item.key)}
                onMouseLeave={handleDropdownLeave}
              >
                <Link
                  href={item.href}
                  className={`h-full flex items-center transition-colors duration-150 ${
                    activeDropdown === item.key
                      ? "text-[#740D20]"
                      : "text-[#292524] hover:text-[#740D20]"
                  }`}
                >
                  <span>{item.name}</span>
                  <ChevronDown
                    className={`w-3 h-3 ml-1 text-[#57534E] shrink-0 transition-transform duration-200 ${
                      activeDropdown === item.key
                        ? "rotate-180 text-[#740D20]"
                        : "group-hover:text-[#740D20]"
                    }`}
                  />
                </Link>

                {/* ORRA-STYLE 2-COLUMN FLOATING DROPDOWN CARD */}
                {activeDropdown === item.key && (
                  <div
                    className={`absolute top-full ${
                      item.align === "right" ? "right-0" : "left-0 -translate-x-2"
                    } z-50 w-[490px] xl:w-[510px] bg-white rounded-b-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.14)] border border-t-0 border-[#ECE6DE] px-8 pt-7 pb-8 text-left normal-case tracking-normal animate-in fade-in duration-150`}
                    onMouseEnter={() => handleDropdownEnter(item.key)}
                    onMouseLeave={handleDropdownLeave}
                  >
                    <div className="flex items-stretch justify-between">
                      {/* LEFT COLUMN: SHOP BY STYLE & SHOP BY METAL */}
                      <div className="w-[195px] flex flex-col shrink-0">
                        {/* 1. SHOP BY STYLE */}
                        <div>
                          <div className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#111111] border-b border-[#F0EBE1] pb-2 mb-3.5">
                            {item.leftColumn.style.title}
                          </div>
                          <div className="space-y-2">
                            {item.leftColumn.style.items.map((sub) => (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                onClick={() => setActiveDropdown(null)}
                                className="text-[13px] text-[#3b3b3b] hover:text-[#740D20] transition-colors duration-150 block py-0.5 font-normal"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        </div>

                        {/* 2. SHOP BY METAL */}
                        <div className="mt-7">
                          <div className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#111111] border-b border-[#F0EBE1] pb-2 mb-3.5">
                            {item.leftColumn.metal.title}
                          </div>
                          <div className="space-y-2">
                            {item.leftColumn.metal.items.map((sub) => (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                onClick={() => setActiveDropdown(null)}
                                className="text-[13px] text-[#3b3b3b] hover:text-[#740D20] transition-colors duration-150 block py-0.5 font-normal"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* VERTICAL DIVIDER */}
                      <div className="w-px bg-[#F0EAE1] self-stretch mx-5 shrink-0" />

                      {/* RIGHT COLUMN: SHOP BY PRICE & NEW ARRIVALS */}
                      <div className="w-[195px] flex flex-col shrink-0">
                        {/* 1. SHOP BY PRICE */}
                        <div>
                          <div className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#111111] border-b border-[#F0EBE1] pb-2 mb-3.5">
                            {item.rightColumn.price.title}
                          </div>
                          <div className="space-y-2">
                            {item.rightColumn.price.items.map((sub) => (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                onClick={() => setActiveDropdown(null)}
                                className="text-[13px] text-[#3b3b3b] hover:text-[#740D20] transition-colors duration-150 block py-0.5 font-normal"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        </div>

                        {/* 2. NEW ARRIVALS */}
                        <div className="mt-7">
                          <Link
                            href={item.rightColumn.newArrivalsHref}
                            onClick={() => setActiveDropdown(null)}
                            className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#111111] hover:text-[#740D20] transition-colors duration-150 block border-b border-[#F0EBE1] pb-2 cursor-pointer"
                          >
                            NEW ARRIVALS
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* OFFERS (Direct Link, No Dropdown) */}
            <Link
              href="/products?filter=offers"
              className="h-[42px] flex items-center text-[#292524] hover:text-[#740D20] transition-colors duration-150"
            >
              Offers
            </Link>
          </div>
        </div>
      </nav>

      {/* ============================================================ */}
      {/* TODAY'S GOLD RATE DIALOG MODAL                               */}
      {/* ============================================================ */}
      <Dialog open={goldRateOpen} onOpenChange={setGoldRateOpen}>
        <DialogContent className="max-w-md bg-[#FFFDF9] border border-[#D8C5A8] p-6 shadow-2xl text-[#2A1B14] rounded-xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2.5 text-lg font-serif font-bold text-[#4A0B16]">
              <div className="w-8 h-8 rounded-full bg-[#FAF2E2] border border-[#C5A46D] flex items-center justify-center">
                <Award className="w-4 h-4 text-[#916600]" />
              </div>
              Jewels Ecstasy — Live Gold & Silver Rates
            </DialogTitle>
          </DialogHeader>

          <div className="mt-3 space-y-4 text-xs">
            <p className="text-[#736050] leading-relaxed">
              Transparent, daily-benchmarked purity rates compliant with Indian Bullion and Jewellers Association (IBJA) standards.
            </p>

            <div className="rounded-lg border border-[#E5D7C3] divide-y divide-[#E5D7C3] bg-[#FAF5EE] overflow-hidden shadow-2xs">
              <div className="flex items-center justify-between p-3.5 bg-gradient-to-r from-[#FFF9F2] to-[#FAF5EE]">
                <div className="flex flex-col">
                  <span className="font-bold text-[#61101E] text-sm">22KT Gold (916 Purity)</span>
                  <span className="text-[10px] text-[#8C7A6B]">Standard Hallmark Jewellery</span>
                </div>
                <span className="font-extrabold text-[#4A0B16] text-base font-serif">₹7,485 / gm</span>
              </div>
              <div className="flex items-center justify-between p-3.5">
                <div className="flex flex-col">
                  <span className="font-bold text-[#7A5826] text-sm">24KT Pure Gold (999 Purity)</span>
                  <span className="text-[10px] text-[#8C7A6B]">Gold Coins & Minted Bars</span>
                </div>
                <span className="font-extrabold text-[#2A1B14] text-base font-serif">₹8,165 / gm</span>
              </div>
              <div className="flex items-center justify-between p-3.5">
                <div className="flex flex-col">
                  <span className="font-bold text-[#4A5568] text-sm">18KT Gold (750 Purity)</span>
                  <span className="text-[10px] text-[#8C7A6B]">Diamond Setting Jewellery</span>
                </div>
                <span className="font-extrabold text-[#2A1B14] text-base font-serif">₹6,124 / gm</span>
              </div>
              <div className="flex items-center justify-between p-3.5">
                <div className="flex flex-col">
                  <span className="font-bold text-[#555] text-sm">Fine Silver (999 Purity)</span>
                  <span className="text-[10px] text-[#8C7A6B]">Silver Utensils & Coins</span>
                </div>
                <span className="font-extrabold text-[#2A1B14] text-base font-serif">₹102 / gm</span>
              </div>
            </div>

            <div className="p-3 bg-[#FAF2E2] rounded-lg border border-[#D4AF37]/50 text-[11px] text-[#6B4E00] space-y-1">
              <div className="font-bold flex items-center gap-1.5 text-[#4A0B16]">
                <ShieldCheck className="w-4 h-4 text-[#A81D33]" />
                100% BIS Hallmarked & HUID Laser Inscribed
              </div>
              <p className="text-[#6B4E00]">
                Every single ornament carries the official 6-digit alphanumeric BIS Hallmark Unique Identification (HUID) guaranteeing exact purity.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ============================================================ */}
      {/* EASY GOLD SCHEME DIALOG MODAL                                */}
      {/* ============================================================ */}
      <Dialog open={goldSchemeOpen} onOpenChange={setGoldSchemeOpen}>
        <DialogContent className="max-w-lg bg-[#FFFDF9] border border-[#D8C5A8] p-6 shadow-2xl text-[#2A1B14] rounded-xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2.5 text-lg font-serif font-bold text-[#4A0B16]">
              <div className="w-8 h-8 rounded-full bg-[#FAF2E2] border border-[#C5A46D] flex items-center justify-center">
                <Layers className="w-4 h-4 text-[#916600]" />
              </div>
              Jewels Ecstasy — Easy Gold Scheme
            </DialogTitle>
          </DialogHeader>

          <div className="mt-3 space-y-4 text-xs text-[#2A1B14]">
            <p className="text-[#665445] leading-relaxed">
              Save the BIG Joy for later through our Easy Gold Scheme. Invest monthly, receive an extra installment on us, and enjoy zero making charges at maturity!
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-lg bg-[#FAF5EE] border border-[#E5D7C3]">
                <h4 className="font-bold text-[#61101E] text-sm mb-1 font-serif">11-Month Easy Plan</h4>
                <p className="text-[11px] text-[#786454] leading-normal">
                  Pay 11 monthly installments of ₹2,000, ₹5,000, or ₹10,000. Jewels Ecstasy adds 1 full installment as our bonus gift!
                </p>
              </div>
              <div className="p-3.5 rounded-lg bg-[#FAF5EE] border border-[#E5D7C3]">
                <h4 className="font-bold text-[#61101E] text-sm mb-1 font-serif">Zero Making Charges</h4>
                <p className="text-[11px] text-[#786454] leading-normal">
                  Redeem on maturity with up to 100% off making charges on select 22KT gold & certified diamond jewellery.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#E8DAC8]">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase text-[#8C7A6B] font-bold">Helpline</span>
                <span className="text-xs font-bold text-[#4A0B16]">+91 98765 43210</span>
              </div>
              <Link
                href="/contact"
                onClick={() => setGoldSchemeOpen(false)}
                className="inline-flex items-center gap-1.5 bg-[#61101E] hover:bg-[#7D1426] text-white px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-sm"
              >
                <span>Join Scheme Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ============================================================ */}
      {/* MOBILE LUXURY NAVIGATION DRAWER                             */}
      {/* ============================================================ */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="relative w-[85%] max-w-[340px] bg-white h-full shadow-2xl flex flex-col z-10 overflow-y-auto">
            {/* 1. Drawer Header (Account + Yellow Circular Close Button) */}
            <div className="p-3.5 bg-white border-b border-[#ECEBE8] flex items-center justify-between">
              <Link
                href={user ? (getRoleDashboardPath(locale, user.role) || `/${locale}/account`) : "/login"}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 text-[#222222] hover:text-[#8A1528] font-medium text-[13.5px] transition-colors"
              >
                <User className="w-4 h-4 text-[#222222]" />
                <span>{user ? (user.name || "Account") : "Account"}</span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-6 h-6 rounded-full bg-[#E5B32A] hover:bg-[#D4A017] flex items-center justify-center text-white shadow-2xs transition-colors cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </div>

            {/* 2. Top Category Showcase Cards (3 Column) */}
            <div className="grid grid-cols-3 gap-2 px-3 pt-3 pb-3 border-b border-[#ECEBE8] bg-white">
              {/* Gold Jewellery */}
              <Link
                href="/categories/gold-jewellery"
                onClick={() => setMobileMenuOpen(false)}
                className="flex flex-col items-center group text-center"
              >
                <div className="relative aspect-square w-full rounded-md overflow-hidden bg-[#5B1024] border border-[#EBE3D7]/60 shadow-2xs group-hover:scale-102 transition-transform">
                  <AppImage
                    src="/images/menu/gold-jewellery.jpg"
                    alt="Gold Jewellery"
                    fill
                    sizes="100px"
                    className="object-cover"
                  />
                </div>
                <span className="mt-1.5 font-medium text-[11px] text-[#222222] group-hover:text-[#8A1528] leading-tight">
                  Gold Jewellery
                </span>
              </Link>

              {/* Diamond Jewellery */}
              <Link
                href="/categories/diamond-jewellery"
                onClick={() => setMobileMenuOpen(false)}
                className="flex flex-col items-center group text-center"
              >
                <div className="relative aspect-square w-full rounded-md overflow-hidden bg-[#5B1024] border border-[#EBE3D7]/60 shadow-2xs group-hover:scale-102 transition-transform">
                  <AppImage
                    src="/images/menu/diamond-jewellery.jpg"
                    alt="Diamond Jewellery"
                    fill
                    sizes="100px"
                    className="object-cover"
                  />
                </div>
                <span className="mt-1.5 font-medium text-[11px] text-[#222222] group-hover:text-[#8A1528] leading-tight">
                  Diamond Jewellery
                </span>
              </Link>

              {/* Platinum Jewellery */}
              <Link
                href="/categories/platinum"
                onClick={() => setMobileMenuOpen(false)}
                className="flex flex-col items-center group text-center"
              >
                <div className="relative aspect-square w-full rounded-md overflow-hidden bg-[#5B1024] border border-[#EBE3D7]/60 shadow-2xs group-hover:scale-102 transition-transform">
                  <AppImage
                    src="/images/menu/platinum-jewellery.jpg"
                    alt="Platinum Jewellery"
                    fill
                    sizes="100px"
                    className="object-cover"
                  />
                </div>
                <span className="mt-1.5 font-medium text-[11px] text-[#222222] group-hover:text-[#8A1528] leading-tight">
                  Platinum Jewellery
                </span>
              </Link>
            </div>

            {/* 3. Category Accordion List */}
            <div className="bg-white flex-1">
              {MOBILE_MENU_CATEGORIES.map((cat) => {
                const isExpanded = expandedCategory === cat.name;
                return (
                  <div key={cat.name} className="border-b border-[#F0EFEB]">
                    <button
                      type="button"
                      onClick={() => setExpandedCategory(isExpanded ? null : cat.name)}
                      className="w-full flex items-center justify-between py-2.5 px-3.5 text-left hover:bg-[#FAF9F7] transition-colors cursor-pointer group"
                    >
                      <span className="flex items-center gap-2.5 font-normal text-[13px] text-[#222222] group-hover:text-[#8A1528]">
                        <span className="text-[#666666] font-light text-base leading-none w-3">
                          {isExpanded ? "−" : "+"}
                        </span>
                        <span>{cat.name}</span>
                      </span>
                    </button>

                    {/* Subcategories */}
                    {isExpanded && (
                      <div className="bg-[#FAF9F7] px-6 py-2 space-y-1.5 border-t border-[#F0EFEB]">
                        {cat.subcategories.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-1 text-[12px] text-[#555555] hover:text-[#8A1528] transition-colors"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* 4. Promotional Pills & Service Badges */}
            <div className="p-3 bg-white space-y-2.5 border-t border-[#ECEBE8]">
              {/* Row 1: 3 Promotional Pills */}
              <div className="grid grid-cols-3 gap-1.5 text-center">
                {/* Express Delivery */}
                <div className="border border-[#F28B20] text-[#D4710A] bg-white rounded-sm p-1.5 flex items-center justify-between gap-1 shadow-2xs">
                  <div className="text-left leading-none">
                    <span className="block text-[8.5px] font-semibold text-[#888888] uppercase">Express</span>
                    <span className="block text-[9.5px] font-bold text-[#D4710A]">Delivery</span>
                  </div>
                  <Truck className="w-4 h-4 text-[#F28B20] shrink-0" />
                </div>

                {/* Gold Scheme */}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setGoldSchemeOpen(true);
                  }}
                  className="border border-[#D4A017] text-[#9A7100] bg-white rounded-sm p-1.5 flex items-center justify-between gap-1 shadow-2xs cursor-pointer hover:bg-[#FFFDF5]"
                >
                  <div className="text-left leading-none">
                    <span className="block text-[8.5px] font-semibold text-[#888888] uppercase">Gold</span>
                    <span className="block text-[9.5px] font-bold text-[#B78103]">Scheme</span>
                  </div>
                  <Award className="w-4 h-4 text-[#D4A017] shrink-0" />
                </button>

                {/* Offers */}
                <Link
                  href="/products?filter=offers"
                  onClick={() => setMobileMenuOpen(false)}
                  className="border border-[#F28B20] text-[#D4710A] bg-white rounded-sm p-1.5 flex items-center justify-between gap-1 shadow-2xs hover:bg-[#FFF9F5]"
                >
                  <div className="text-left leading-none">
                    <span className="block text-[10px] font-bold text-[#D4710A]">Offers</span>
                  </div>
                  <span className="w-3.5 h-3.5 rounded-full bg-[#F28B20] text-white text-[9px] font-bold flex items-center justify-center shrink-0">
                    %
                  </span>
                </Link>
              </div>

              {/* Row 2 & 3: 2x2 Grid of Service Buttons */}
              <div className="grid grid-cols-2 gap-1.5">
                {/* Diamond Certificate */}
                <Link
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="border border-[#F2A299] text-[#C0392B] bg-white rounded-sm px-2 py-2 flex items-center gap-1.5 text-[11px] font-medium hover:bg-[#FFF5F4] transition-colors"
                >
                  <Gem className="w-3.5 h-3.5 text-[#C0392B] shrink-0" />
                  <span className="truncate">Diamond Certificate</span>
                </Link>

                {/* Gold Rate */}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setGoldRateOpen(true);
                  }}
                  className="border border-[#F2A299] text-[#C0392B] bg-white rounded-sm px-2 py-2 flex items-center gap-1.5 text-[11px] font-medium hover:bg-[#FFF5F4] transition-colors cursor-pointer text-left"
                >
                  <Award className="w-3.5 h-3.5 text-[#C0392B] shrink-0" />
                  <span className="truncate">Gold Rate</span>
                </button>

                {/* Advance Booking */}
                <Link
                  href="/contact?type=advance-booking"
                  onClick={() => setMobileMenuOpen(false)}
                  className="border border-[#F2A299] text-[#C0392B] bg-white rounded-sm px-2 py-2 flex items-center gap-1.5 text-[11px] font-medium hover:bg-[#FFF5F4] transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#C0392B] shrink-0" />
                  <span className="truncate">Advance Booking</span>
                </Link>

                {/* Store Locator */}
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="border border-[#F2A299] text-[#C0392B] bg-white rounded-sm px-2 py-2 flex items-center gap-1.5 text-[11px] font-medium hover:bg-[#FFF5F4] transition-colors"
                >
                  <Store className="w-3.5 h-3.5 text-[#C0392B] shrink-0" />
                  <span className="truncate">Store Locator</span>
                </Link>
              </div>

              {/* Row 4: Buy Gift Card */}
              <Link
                href="/contact?type=gift-card"
                onClick={() => setMobileMenuOpen(false)}
                className="border border-[#F2A299] text-[#C0392B] bg-white rounded-sm px-2.5 py-2 flex items-center gap-2 text-[11px] font-medium hover:bg-[#FFF5F4] transition-colors w-full"
              >
                <Gift className="w-3.5 h-3.5 text-[#C0392B] shrink-0" />
                <span>Buy Gift Card</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
