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
    name: "Earrings",
    href: "/categories/earrings",
    subcategories: [
      { name: "All Earrings", href: "/categories/earrings" },
      { name: "Stud Earrings", href: "/categories/earrings?style=studs" },
      { name: "Jhumkas", href: "/categories/earrings?style=jhumkas" },
      { name: "Drop & Danglers", href: "/categories/earrings?style=drops" },
      { name: "Hoops & Balis", href: "/categories/earrings?style=hoops" },
    ],
  },
  {
    name: "Pendants",
    href: "/categories/pendants",
    subcategories: [
      { name: "All Pendants", href: "/categories/pendants" },
      { name: "Solitaire Pendants", href: "/categories/pendants?type=solitaire" },
      { name: "Gemstone Pendants", href: "/categories/pendants?type=gemstone" },
      { name: "Religious Pendants", href: "/categories/pendants?type=religious" },
    ],
  },
  {
    name: "Rings",
    href: "/categories/rings",
    subcategories: [
      { name: "All Rings", href: "/categories/rings" },
      { name: "Solitaire Rings", href: "/categories/rings?type=solitaire" },
      { name: "Engagement Rings", href: "/categories/rings?type=engagement" },
      { name: "Daily Wear Rings", href: "/categories/rings?type=daily" },
      { name: "Platinum Bands", href: "/categories/platinum" },
      { name: "Men's Rings", href: "/categories/rings?gender=men" },
    ],
  },
  {
    name: "Nosepins",
    href: "/categories/nosepins",
    subcategories: [
      { name: "All Nosepins", href: "/categories/nosepins" },
      { name: "Diamond Stud Nosepins", href: "/categories/nosepins?type=diamond" },
      { name: "Gold Wire Nosepins", href: "/categories/nosepins?type=gold" },
    ],
  },
  {
    name: "Bangles & Bracelets",
    href: "/categories/bangles-bracelets",
    subcategories: [
      { name: "All Bangles & Bracelets", href: "/categories/bangles-bracelets" },
      { name: "Daily Wear Bangles", href: "/categories/bangles-bracelets?type=daily" },
      { name: "Diamond Bracelets", href: "/categories/bangles-bracelets?type=diamond" },
      { name: "Traditional Kada", href: "/categories/bangles-bracelets?type=kada" },
    ],
  },
  {
    name: "Diamond Jewellery",
    href: "/categories/diamond-jewellery",
    subcategories: [
      { name: "All Diamond Jewellery", href: "/categories/diamond-jewellery" },
      { name: "Diamond Rings", href: "/categories/rings?type=diamond" },
      { name: "Diamond Earrings", href: "/categories/earrings?type=diamond" },
      { name: "Diamond Necklaces", href: "/categories/necklaces?type=diamond" },
    ],
  },
  {
    name: "More Jewellery",
    href: "/categories/gold-jewellery",
    subcategories: [
      { name: "24KT Gold Coins & Bars", href: "/categories/gold-coins" },
      { name: "Auspicious Mangalsutra", href: "/categories/mangalsutra" },
      { name: "Platinum Collection", href: "/categories/platinum" },
      { name: "Royal Bridal Symphony", href: "/collections/royal-bridal-symphony" },
    ],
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
    <header className="w-full bg-[#FCF9F5] sticky top-0 z-50 select-none shadow-[0_4px_20px_rgba(42,27,20,0.06)] font-sans">
      {/* ============================================================ */}
      {/* 1. TOP ANNOUNCEMENT BAR (Deep Royal Maroon with Gold Motifs) */}
      {/* ============================================================ */}
      <div className="w-full bg-gradient-to-r from-[#4A0B16] via-[#61101E] to-[#4A0B16] text-[#F9EAD4] border-b border-[#D4AF37]/25">
        <div className="max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8 xl:px-10 h-[34px] sm:h-[36px] flex items-center justify-between text-[11px] sm:text-[12px] font-medium tracking-wide">
          {/* Left Highlights (Desktop) */}
          <div className="hidden lg:flex items-center gap-4 text-[#E6C987]/90">
            {/* Subtle Gold Ornamental Floral Motif */}
            <svg
              className="w-3.5 h-3.5 text-[#D4AF37]/70 shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2L13.8 8.2L20 10L13.8 11.8L12 18L10.2 11.8L4 10L10.2 8.2L12 2Z" />
            </svg>
            <span className="flex items-center gap-1.5 hover:text-[#FFF4DC] transition-colors">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>100% BIS Hallmarked 22KT Gold</span>
            </span>
            <span className="text-[#D4AF37]/40">◆</span>
            <span className="flex items-center gap-1.5 hover:text-[#FFF4DC] transition-colors">
              <Gem className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Certified Natural Diamonds</span>
            </span>
          </div>

          {/* Center Announcement & Easy Gold Scheme CTA */}
          <div className="flex-1 lg:flex-initial flex items-center justify-center gap-1.5 sm:gap-2 text-center text-white/95 min-w-0">
            <Sparkles className="w-3.5 h-3.5 text-[#E6C987] shrink-0 animate-pulse" />
            <span className="truncate max-w-[130px] xs:max-w-[200px] sm:max-w-none text-[10px] sm:text-[12px]">
              Save the BIG Joy for later with our <strong className="font-semibold text-[#FFDF80]">Easy Gold Scheme</strong>
            </span>
            <button
              type="button"
              onClick={() => setGoldSchemeOpen(true)}
              className="ml-0.5 sm:ml-1 inline-flex items-center gap-0.5 sm:gap-1 bg-[#D4AF37] hover:bg-[#E6C987] text-[#4A0B16] font-bold text-[9px] sm:text-[11px] uppercase tracking-wider px-1.5 sm:px-2.5 py-0.5 rounded-full transition-all duration-200 hover:scale-105 shadow-xs cursor-pointer shrink-0"
            >
              <span>Join Scheme</span>
              <ArrowRight className="w-2.5 h-2.5 stroke-[2.5]" />
            </button>
          </div>

          {/* Right Links (Desktop: Store Locator & Currency) */}
          <div className="hidden lg:flex items-center gap-4 text-[#E6C987]/90">
            <Link
              href="/contact"
              className="flex items-center gap-1.5 hover:text-[#FFF4DC] transition-colors text-white/90"
            >
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Store Locator</span>
            </Link>
            <span className="text-[#D4AF37]/40">◆</span>
            {/* Country / Currency selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex items-center gap-1.5 hover:text-[#FFF4DC] transition-colors cursor-pointer outline-hidden"
                >
                  <div className="w-4 h-4 rounded-full overflow-hidden shrink-0 flex items-center justify-center border border-[#D4AF37]/50">
                    <FlagIcon countryCode="in" size={16} className="w-4 h-4 object-cover" />
                  </div>
                  <span className="font-semibold text-[#FFF4DC]">India (₹ INR)</span>
                  <ChevronDown className="w-3 h-3 text-[#E6C987]" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-[#FFFDF9] border border-[#D8C5A8] p-1.5 shadow-xl text-[#2A1B14] z-50">
                {countryMenuItems}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 2. MAIN LUXURY BRAND HEADER (Warm Ivory with Gold Accents)   */}
      {/* ============================================================ */}
      <div className="relative w-full bg-[#FCF9F5] border-b border-[#E8DAC8] py-2 sm:py-3 lg:py-3.5">
        {/* Delicate Ornamental Corner Motifs (Desktop) */}
        <div className="absolute top-1 left-2 pointer-events-none hidden xl:block opacity-40">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M2 22V6C2 3.79086 3.79086 2 6 2H22" stroke="#C5A46D" strokeWidth="1.2" />
            <circle cx="6" cy="6" r="2" fill="#C5A46D" />
          </svg>
        </div>
        <div className="absolute top-1 right-2 pointer-events-none hidden xl:block opacity-40">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M22 22V6C22 3.79086 20.2091 2 18 2H2" stroke="#C5A46D" strokeWidth="1.2" />
            <circle cx="18" cy="6" r="2" fill="#C5A46D" />
          </svg>
        </div>

        {/* MOBILE TOP ROW (<768px): menu · logo ········ country · wishlist · bag */}
        <div className="md:hidden flex items-center justify-between gap-2 px-3 min-w-0">
          <div className="flex items-center gap-1.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="-ml-1 p-1 text-[#3D2517] hover:bg-[#F7E6DC] rounded-md transition-colors shrink-0"
              aria-label="Open navigation menu"
            >
              <Menu className="w-[22px] h-[22px] stroke-[1.6]" />
            </button>
            <Link href="/" className="block shrink min-w-0" aria-label="Jewels Ecstasy — Home">
              <img
                src="/images/jewels-ecstasy-logo.png"
                alt="Jewels Ecstasy — Luxury Indian Jewellery"
                width={1876}
                height={943}
                style={{ imageRendering: "-webkit-optimize-contrast" }}
                className="block h-[46px] min-[390px]:h-[50px] w-auto max-w-full object-contain"
              />
            </Link>
          </div>

          <div className="flex items-center gap-1 min-[390px]:gap-1.5 shrink-0">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex items-center gap-1 h-[28px] pl-1.5 pr-1.5 rounded-full border border-[#F3CDBD] bg-white text-[12px] font-medium text-[#3D2517] cursor-pointer outline-hidden"
                  aria-label="Select country: India"
                >
                  <span className="w-4 h-4 rounded-full overflow-hidden shrink-0 flex items-center justify-center">
                    <FlagIcon countryCode="in" size={16} className="w-4 h-4 object-cover" />
                  </span>
                  <span>India</span>
                  <ChevronDown className="w-3 h-3 text-[#E8705A] stroke-[2]" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-[#FFFDF9] border border-[#D8C5A8] p-1.5 shadow-xl text-[#2A1B14] z-50">
                {countryMenuItems}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              href="/account/wishlist"
              className="relative p-1.5 text-[#E8705A] hover:text-[#D4553C] transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-[22px] h-[22px] stroke-[1.4]" />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 h-4 min-w-4 px-1 rounded-full bg-[#E8705A] text-white text-[9px] font-bold flex items-center justify-center border border-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              className="relative -mr-1 p-1.5 text-[#E8705A] hover:text-[#D4553C] transition-colors"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-[22px] h-[22px] stroke-[1.4]" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 h-4 min-w-4 px-1 rounded-full bg-[#E8705A] text-white text-[9px] font-bold flex items-center justify-center border border-white">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        <div className="max-w-[1720px] mx-auto px-2.5 sm:px-6 lg:px-8 xl:px-10 hidden md:flex items-center justify-between gap-1.5 sm:gap-4 lg:gap-8 min-w-0">
          {/* Mobile Left: Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-1.5 text-[#4A0B16] hover:bg-[#F3E8DB] rounded-md transition-colors"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2]" />
          </button>

          {/* BRAND LOGO with Champagne-Gold Accents */}
          <Link
            href="/"
            className="flex items-center gap-2 group shrink-0 transition-transform duration-200 hover:scale-[1.01]"
            aria-label="Jewels Ecstasy — Home"
          >
            <div className="relative py-0.5">
              <img
                src="/images/jewels-ecstasy-logo.png"
                alt="Jewels Ecstasy — Luxury Indian Jewellery"
                style={{ imageRendering: "-webkit-optimize-contrast" }}
                className="h-[38px] sm:h-[50px] lg:h-[64px] 2xl:h-[70px] w-auto max-w-[145px] sm:max-w-[200px] lg:max-w-[240px] object-contain drop-shadow-[0_2px_4px_rgba(212,175,55,0.15)]"
              />
            </div>
          </Link>

          {/* DESKTOP SEARCH BAR WITH JOYALUKKAS AUTOCOMPLETE */}
          <div className="hidden md:flex flex-1 max-w-[580px] 2xl:max-w-[660px] mx-2 lg:mx-4">
            <JoyalukkasSearchBar
              variant="header-desktop"
              placeholder="Search for 22KT Gold, Solitaire Diamonds, Bridal Sets..."
            />
          </div>

          {/* RIGHT ACTION CLUSTER: Concierge Phone, Gold Scheme, Account, Wishlist, Bag */}
          <div className="flex items-center gap-1 sm:gap-4 lg:gap-6 2xl:gap-8 shrink-0">
            {/* Desktop Concierge / Telephone area */}
            <a
              href="tel:+919876543210"
              className="hidden xl:flex items-center gap-2.5 py-1 px-2.5 rounded-lg border border-[#E9DCC9] bg-[#FAF5EE] hover:border-[#C5A46D] transition-colors group"
            >
              <div className="w-8 h-8 rounded-full bg-[#61101E] text-[#FFDF80] flex items-center justify-center group-hover:scale-105 transition-transform">
                <Phone className="w-3.5 h-3.5 stroke-[2]" />
              </div>
              <div className="flex flex-col text-left leading-tight">
                <span className="text-[10px] uppercase tracking-wider text-[#8A7563] font-semibold">Toll-Free Concierge</span>
                <span className="text-[13px] font-bold text-[#4A0B16] font-serif tracking-tight">+91 98765 43210</span>
              </div>
            </a>

            {/* Gold Scheme Bullion Shortcut (Desktop/Tablet) */}
            <button
              type="button"
              onClick={() => setGoldSchemeOpen(true)}
              className="hidden lg:flex items-center gap-2 py-1 px-3 rounded-full bg-gradient-to-r from-[#FAF1E3] to-[#F5E6CC] border border-[#D4AF37]/60 hover:border-[#D4AF37] hover:shadow-xs transition-all cursor-pointer group"
              aria-label="Easy Gold Scheme"
            >
              <img
                src="/images/gold-scheme-bars.png"
                alt="Gold Scheme"
                className="h-[20px] w-auto object-contain shrink-0 group-hover:scale-110 transition-transform"
              />
              <div className="flex flex-col text-left leading-none">
                <span className="text-[9px] uppercase tracking-wider text-[#A67C2E] font-bold">Smart Invest</span>
                <span className="text-[11.5px] font-bold text-[#4A0B16]">Gold Scheme</span>
              </div>
            </button>

            {/* 1. Account Button & Luxury Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex flex-col items-center justify-center text-[#3D2517] hover:text-[#7A1122] transition-colors group p-1 cursor-pointer outline-hidden"
                  aria-label="User Account"
                >
                  <div className="relative p-1 rounded-full group-hover:bg-[#F2E5D5] transition-colors">
                    <User className="w-5 h-5 2xl:w-6 2xl:h-6 stroke-[1.8] group-hover:scale-105 transition-transform" />
                  </div>
                  <span className="hidden md:inline text-[10.5px] 2xl:text-[11.5px] font-medium tracking-tight mt-0.5 truncate max-w-[64px]">
                    {user?.name ? user.name.split(" ")[0] : "Account"}
                  </span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-[#FFFDF9] border border-[#D8C5A8] p-2 shadow-2xl rounded-lg text-[#2A1B14] z-50">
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
                        Sign in to access your wishlist, diamond certificates & orders.
                      </p>
                      <Link
                        href="/login"
                        className="block w-full py-1.5 px-3 bg-[#61101E] hover:bg-[#7D1426] text-white rounded text-xs font-bold transition-colors shadow-2xs"
                      >
                        Sign In
                      </Link>
                    </div>
                    <DropdownMenuItem asChild>
                      <Link href="/register" className="text-xs py-2 px-3 hover:bg-[#F5EADB] rounded cursor-pointer font-medium">
                        Create New Account
                      </Link>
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

            {/* 2. Wishlist Button */}
            <Link
              href="/account/wishlist"
              className="flex flex-col items-center justify-center text-[#3D2517] hover:text-[#7A1122] transition-colors group p-1"
              aria-label="Wishlist"
            >
              <div className="relative p-1 rounded-full group-hover:bg-[#F2E5D5] transition-colors">
                <Heart className="w-5 h-5 2xl:w-6 2xl:h-6 stroke-[1.8] group-hover:scale-105 transition-transform" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full bg-[#8A162B] text-white text-[10px] font-bold flex items-center justify-center shadow-xs border border-white">
                    {wishlistCount}
                  </span>
                )}
              </div>
              <span className="hidden md:inline text-[10.5px] 2xl:text-[11.5px] font-medium tracking-tight mt-0.5">
                Wishlist
              </span>
            </Link>

            {/* 3. Shopping Bag Button */}
            <Link
              href="/cart"
              className="flex flex-col items-center justify-center text-[#3D2517] hover:text-[#7A1122] transition-colors group p-1"
              aria-label="Shopping Bag"
            >
              <div className="relative p-1 rounded-full group-hover:bg-[#F2E5D5] transition-colors">
                <ShoppingBag className="w-5 h-5 2xl:w-6 2xl:h-6 stroke-[1.8] group-hover:scale-105 transition-transform" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full bg-[#61101E] text-white text-[10px] font-bold flex items-center justify-center shadow-xs border border-white">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden md:inline text-[10.5px] 2xl:text-[11.5px] font-medium tracking-tight mt-0.5">
                Bag
              </span>
            </Link>
          </div>
        </div>

        {/* MOBILE EXPANDED SEARCH ROW WITH JOYALUKKAS AUTOCOMPLETE */}
        <div className="md:hidden mt-2 px-3">
          <JoyalukkasSearchBar
            variant="header-mobile"
            placeholder="Search for Diamond Jewellery, Gold..."
          />
        </div>
      </div>

      {/* ============================================================ */}
      {/* 3. CATEGORY NAVIGATION ROW (Cream Ivory with Gold Dividers) */}
      {/* ============================================================ */}
      <nav className="w-full bg-[#FAF5EE] border-b border-[#E8DAC8] overflow-x-auto no-scrollbar hidden md:block">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 h-[44px] 2xl:h-[48px] flex items-center justify-between text-[12.5px] 2xl:text-[13.5px] font-medium text-[#2E1D13] whitespace-nowrap">
          {/* 1. New Arrivals (Soft Blush Highlight) */}
          <Link
            href="/products?sort=newest"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCEEEA] hover:bg-[#F9DDD6] text-[#7A1325] border border-[#F4D1C7] transition-all duration-200 font-semibold shadow-2xs hover:scale-105 shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#A8263E]" />
            <span>New Arrivals</span>
          </Link>

          <span className="text-[#C5A46D]/60 select-none">·</span>

          {/* 2. Gold Jewellery (With Dropdown Panel) */}
          <div
            className="relative"
            onMouseEnter={() => handleDropdownEnter("gold")}
            onMouseLeave={handleDropdownLeave}
          >
            <Link
              href="/categories/gold-jewellery"
              className="py-2.5 flex items-center gap-1 text-[#2E1D13] hover:text-[#61101E] transition-colors group"
            >
              <span className="group-hover:border-b-2 group-hover:border-[#C5A46D] transition-all">Gold Jewellery</span>
              <ChevronDown className="w-3 h-3 text-[#A8884F] group-hover:rotate-180 transition-transform" />
            </Link>

            {activeDropdown === "gold" && (
              <div className="absolute top-full left-0 w-[420px] bg-[#FFFDF9] border border-[#D8C5A8] rounded-b-lg shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="text-[10px] uppercase tracking-wider font-bold text-[#A8884F] pb-2 border-b border-[#EADCC8] mb-3">
                  Hallmarked 22KT & 18KT Pure Gold
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <Link href="/categories/gold-jewellery" className="p-2 hover:bg-[#F8EFE4] rounded transition-colors block">
                    <strong className="block text-[#4A0B16]">Bridal Gold Sets</strong>
                    <span className="text-[11px] text-[#786454]">Chokers, Haram & Raani Haar</span>
                  </Link>
                  <Link href="/categories/bangles-bracelets" className="p-2 hover:bg-[#F8EFE4] rounded transition-colors block">
                    <strong className="block text-[#4A0B16]">Bangles & Kadas</strong>
                    <span className="text-[11px] text-[#786454]">Kadas, Kada Bracelets, Valayal</span>
                  </Link>
                  <Link href="/categories/necklaces" className="p-2 hover:bg-[#F8EFE4] rounded transition-colors block">
                    <strong className="block text-[#4A0B16]">Chains & Pendants</strong>
                    <span className="text-[11px] text-[#786454]">Daily wear & festive chains</span>
                  </Link>
                  <Link href="/categories/mangalsutra" className="p-2 hover:bg-[#F8EFE4] rounded transition-colors block">
                    <strong className="block text-[#4A0B16]">Mangalsutras</strong>
                    <span className="text-[11px] text-[#786454]">Traditional & modern designs</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <span className="text-[#C5A46D]/60 select-none">·</span>

          {/* 3. Diamond Jewellery */}
          <div
            className="relative"
            onMouseEnter={() => handleDropdownEnter("diamond")}
            onMouseLeave={handleDropdownLeave}
          >
            <Link
              href="/categories/diamond-jewellery"
              className="py-2.5 flex items-center gap-1 text-[#2E1D13] hover:text-[#61101E] transition-colors group"
            >
              <span className="group-hover:border-b-2 group-hover:border-[#C5A46D] transition-all">Diamond Jewellery</span>
              <ChevronDown className="w-3 h-3 text-[#A8884F] group-hover:rotate-180 transition-transform" />
            </Link>

            {activeDropdown === "diamond" && (
              <div className="absolute top-full left-0 w-[420px] bg-[#FFFDF9] border border-[#D8C5A8] rounded-b-lg shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="text-[10px] uppercase tracking-wider font-bold text-[#A8884F] pb-2 border-b border-[#EADCC8] mb-3">
                  Certified Natural Diamonds (IGI / SGL)
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <Link href="/categories/diamond-jewellery" className="p-2 hover:bg-[#F8EFE4] rounded transition-colors block">
                    <strong className="block text-[#4A0B16]">Solitaires & Rings</strong>
                    <span className="text-[11px] text-[#786454]">Engagement & anniversary rings</span>
                  </Link>
                  <Link href="/categories/earrings" className="p-2 hover:bg-[#F8EFE4] rounded transition-colors block">
                    <strong className="block text-[#4A0B16]">Diamond Earrings</strong>
                    <span className="text-[11px] text-[#786454]">Studs, drops & chandeliers</span>
                  </Link>
                  <Link href="/categories/necklaces" className="p-2 hover:bg-[#F8EFE4] rounded transition-colors block">
                    <strong className="block text-[#4A0B16]">Diamond Necklaces</strong>
                    <span className="text-[11px] text-[#786454]">Tennis necklaces & pendants</span>
                  </Link>
                  <Link href="/categories/bangles-bracelets" className="p-2 hover:bg-[#F8EFE4] rounded transition-colors block">
                    <strong className="block text-[#4A0B16]">Diamond Bracelets</strong>
                    <span className="text-[11px] text-[#786454]">Tennis bracelets & cuffs</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <span className="text-[#C5A46D]/60 select-none">·</span>

          {/* 4. Earrings */}
          <Link
            href="/categories/earrings"
            className="py-2.5 text-[#2E1D13] hover:text-[#61101E] transition-colors group"
          >
            <span className="group-hover:border-b-2 group-hover:border-[#C5A46D] transition-all">Earrings</span>
          </Link>

          <span className="text-[#C5A46D]/60 select-none">·</span>

          {/* 5. Pendants & Necklaces */}
          <Link
            href="/categories/necklaces"
            className="py-2.5 text-[#2E1D13] hover:text-[#61101E] transition-colors group"
          >
            <span className="group-hover:border-b-2 group-hover:border-[#C5A46D] transition-all">Pendants & Necklaces</span>
          </Link>

          <span className="text-[#C5A46D]/60 select-none">·</span>

          {/* 6. Rings */}
          <Link
            href="/categories/rings"
            className="py-2.5 text-[#2E1D13] hover:text-[#61101E] transition-colors group"
          >
            <span className="group-hover:border-b-2 group-hover:border-[#C5A46D] transition-all">Rings</span>
          </Link>

          <span className="text-[#C5A46D]/60 select-none">·</span>

          {/* 7. Men's Jewellery */}
          <Link
            href="/products?filter=men"
            className="py-2.5 text-[#2E1D13] hover:text-[#61101E] transition-colors group"
          >
            <span className="group-hover:border-b-2 group-hover:border-[#C5A46D] transition-all">Men&apos;s Jewellery</span>
          </Link>

          <span className="text-[#C5A46D]/60 select-none">·</span>

          {/* 8. Gifting & Gold Coins */}
          <Link
            href="/categories/gold-coins"
            className="py-2.5 flex items-center gap-1.5 text-[#2E1D13] hover:text-[#61101E] transition-colors group"
          >
            <Gift className="w-3.5 h-3.5 text-[#A8884F]" />
            <span className="group-hover:border-b-2 group-hover:border-[#C5A46D] transition-all">Gifting</span>
          </Link>

          <span className="text-[#C5A46D]/60 select-none">·</span>

          {/* 9. Wedding Collections */}
          <Link
            href="/collections/royal-bridal-symphony"
            className="py-2.5 text-[#2E1D13] hover:text-[#61101E] transition-colors group"
          >
            <span className="group-hover:border-b-2 group-hover:border-[#C5A46D] transition-all">Wedding Collections</span>
          </Link>

          <span className="text-[#C5A46D]/60 select-none">·</span>

          {/* 10. Offers (Elegant Maroon / Gold Badge) */}
          <Link
            href="/products?filter=offers"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#61101E] to-[#7D1426] text-[#FFF4DC] border border-[#D4AF37]/50 font-semibold text-xs tracking-wide shadow-xs hover:brightness-110 transition-all shrink-0"
          >
            <Sparkles className="w-3 h-3 text-[#FFDF80]" />
            <span>Offers</span>
          </Link>

          <span className="text-[#C5A46D]/60 select-none">·</span>

          {/* 11. Today's Gold Rate (Muted Antique Gold Badge) */}
          <button
            type="button"
            onClick={() => setGoldRateOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FAF2E2] hover:bg-[#F5E6C7] text-[#735000] border border-[#C5A46D] transition-colors font-semibold text-xs cursor-pointer shrink-0"
          >
            <Award className="w-3.5 h-3.5 text-[#916600]" />
            <span>Today&apos;s Gold Rate</span>
            <span className="font-bold text-[#4A0B16] ml-0.5">₹7,485/g</span>
          </button>
        </div>
      </nav>

      {/* ============================================================ */}
      {/* 4. SLIM JEWELLERY-BENEFITS STRIP (Hallmarking, Delivery, etc)*/}
      {/* ============================================================ */}
      <div className="w-full bg-[#FAF7F2] border-b border-[#EAE0D2] py-1.5 text-[#635345] text-[11px] 2xl:text-[11.5px] hidden sm:block">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between gap-4 font-medium overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1.5 shrink-0">
            <ShieldCheck className="w-3.5 h-3.5 text-[#916600]" />
            <span>100% BIS Hallmarked 22KT Gold</span>
          </div>
          <span className="text-[#C5A46D]/40">|</span>
          <div className="flex items-center gap-1.5 shrink-0">
            <Gem className="w-3.5 h-3.5 text-[#916600]" />
            <span>IGI / SGL Certified Natural Diamonds</span>
          </div>
          <span className="text-[#C5A46D]/40">|</span>
          <div className="flex items-center gap-1.5 shrink-0">
            <Clock className="w-3.5 h-3.5 text-[#916600]" />
            <span>Lifetime Exchange & Guaranteed Buyback</span>
          </div>
          <span className="text-[#C5A46D]/40">|</span>
          <div className="flex items-center gap-1.5 shrink-0">
            <Gift className="w-3.5 h-3.5 text-[#916600]" />
            <span>Free Insured Pan-India Express Delivery</span>
          </div>
        </div>
      </div>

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
