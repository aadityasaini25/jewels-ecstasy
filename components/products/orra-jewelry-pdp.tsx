"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Sparkles,
  Share2,
  Heart,
  Ruler,
  MapPin,
  Copy,
  Check,
  CheckCircle2,
  ShieldCheck,
  Truck,
  RotateCcw,
  Gem,
  Award,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
  Layers,
} from "lucide-react";
import { AppImage } from "@/components/ui/app-image";
import { useCartActions } from "@/hooks/use-cart";
import { useWishlist } from "@/hooks/use-wishlist";
import { toast } from "@/components/ui/toast-notification";
import { cn } from "@/lib/utils";

export interface OrraJewelryPDPProps {
  product: {
    _id: string;
    name: string;
    slug: string;
    sku?: string;
    price: number;
    compareAtPrice?: number;
    images?: string[];
    media?: Array<{
      _id?: string;
      type?: string;
      url?: string;
      mimeType?: string;
      thumbnailUrl?: string;
      position?: number;
    }>;
    description?: string;
    shortDescription?: string;
    attributes?: Array<{ name: string; value: string }>;
    category?: { name?: string; slug?: string };
    rating?: number;
    reviewCount?: number;
  };
  locale?: string;
}

export function OrraJewelryPDP({ product, locale = "en" }: OrraJewelryPDPProps) {
  const { addItem } = useCartActions();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();

  // Selected size state
  const [selectedSize, setSelectedSize] = useState("2.5");
  const [activeTab, setActiveTab] = useState<"details" | "priceBreakup">("details");

  // Lightbox modal state
  const [activeImageModal, setActiveImageModal] = useState<string | null>(null);

  // Size chart modal state
  const [isSizeChartOpen, setIsSizeChartOpen] = useState(false);

  // Pincode validation state
  const [pincode, setPincode] = useState("");
  const [pincodeStatus, setPincodeStatus] = useState<"idle" | "valid" | "invalid">("idle");
  const [isCopied, setIsCopied] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  // Mobile slider state
  const [activeMobileSlide, setActiveMobileSlide] = useState(0);
  const mobileSliderRef = useRef<HTMLDivElement>(null);

  const handleMobileScroll = () => {
    if (!mobileSliderRef.current) return;
    const { scrollLeft, clientWidth } = mobileSliderRef.current;
    if (clientWidth > 0) {
      const newIndex = Math.round(scrollLeft / clientWidth);
      if (newIndex >= 0 && newIndex < galleryItems.length && newIndex !== activeMobileSlide) {
        setActiveMobileSlide(newIndex);
      }
    }
  };

  const scrollToMobileSlide = (index: number) => {
    if (!mobileSliderRef.current) return;
    const clientWidth = mobileSliderRef.current.clientWidth;
    mobileSliderRef.current.scrollTo({
      left: index * clientWidth,
      behavior: "smooth",
    });
    setActiveMobileSlide(index);
  };

  const price = product.price || 553610;
  const sku = product.sku || "OBS28Q09";
  const productName = product.name || "Refined Casual Yellow Diamond Bangle";
  const isWishlisted = isInWishlist(product._id);

  const categoryName =
    product.category?.name ||
    (product.name?.toLowerCase().includes("ring")
      ? "Rings"
      : product.name?.toLowerCase().includes("earring")
      ? "Earrings"
      : product.name?.toLowerCase().includes("necklace")
      ? "Necklaces"
      : product.name?.toLowerCase().includes("bangle") || product.name?.toLowerCase().includes("bracelet")
      ? "Bracelets"
      : product.name?.toLowerCase().includes("pendant")
      ? "Pendants"
      : product.name?.toLowerCase().includes("mangalsutra")
      ? "Mangalsutras"
      : "Jewellery");

  const categorySlug =
    product.category?.slug ||
    (categoryName === "Jewellery" ? "all" : categoryName.toLowerCase());

  const handleToggleWishlist = () => {
    if (isWishlisted) {
      removeFromWishlist(product._id);
      toast.success("Removed from wishlist");
    } else {
      addToWishlist(product._id);
      toast.success("Added to wishlist");
    }
  };

  // Product Gallery Images & Video
  const defaultImages = [
    "/images/products/b2b-samples/crown-solitaire-diamond-ring/crown-solitaire-diamond-ring-v2-1.webp",
    "/images/products/b2b-samples/crown-solitaire-diamond-ring/crown-solitaire-diamond-ring-v2-2.webp",
    "/images/products/b2b-samples/crown-solitaire-diamond-ring/crown-solitaire-diamond-ring-v2-3.webp",
    "/images/products/b2b-samples/crown-solitaire-diamond-ring/crown-solitaire-diamond-ring-v2-4.webp",
    "/images/products/b2b-samples/crown-solitaire-diamond-ring/crown-solitaire-diamond-ring-v2-5.webp",
  ];

  const rawImages =
    product.images && product.images.length >= 3
      ? product.images
      : defaultImages;

  // Use cache-busted -v2- filenames for regenerated b2b-samples images
  const galleryImages = rawImages.map((src) => {
    const clean = src.replace(/\?v=\d+$/, "");
    return clean.includes("/b2b-samples/") && !clean.includes("-v2-")
      ? clean.replace(/-(\d+)\.(webp|jpg)$/, "-v2-$1.$2")
      : clean;
  });

  // Resolve product video (from product.media or B2B sample slug convention)
  const mediaVideo = product.media?.find((m) => m.type === "video" && m.url);
  const videoUrl =
    mediaVideo?.url ||
    (product.slug && galleryImages[0]?.includes("/b2b-samples/")
      ? `/images/products/b2b-samples/${product.slug}/${product.slug}-video.mp4`
      : null);
  const videoPoster =
    mediaVideo?.thumbnailUrl ||
    (product.slug && videoUrl
      ? `/images/products/b2b-samples/${product.slug}/${product.slug}-video-thumb.webp`
      : galleryImages[0]);

  const galleryItems: Array<{
    type: "image" | "video";
    src: string;
    poster?: string;
  }> = videoUrl
    ? [
        { type: "image", src: galleryImages[0] },
        { type: "video", src: videoUrl, poster: videoPoster },
        ...galleryImages.slice(1).map((src) => ({ type: "image" as const, src })),
      ]
    : galleryImages.map((src) => ({ type: "image" as const, src }));

  // Attributes lookup helper
  const getAttr = (names: string[], fallback: string) => {
    if (!product.attributes) return fallback;
    for (const name of names) {
      const match = product.attributes.find(
        (a) => a.name.toLowerCase() === name.toLowerCase() || a.name.toLowerCase().includes(name.toLowerCase())
      );
      if (match?.value) return match.value;
    }
    return fallback;
  };

  const goldPurity = getAttr(["Purity", "Gold Purity"], "14KT");
  const goldColour = getAttr(["Colour", "Color", "Metal"], "Yellow");
  const goldWeight = getAttr(["Gold Weight", "Net Weight"], "22.89 g");
  const diamondType = getAttr(["Diamond Type", "Clarity"], "SI-IJ");
  const diamondWeight = getAttr(["Diamond Weight", "Carat"], "2.10 ct");
  const diamondPieces = getAttr(["Diamond Pieces", "Pieces", "No. Pcs"], "320 Pcs");
  const grossWeight = getAttr(["Gross Weight"], "23.09 g");

  // Price Breakup Calculations
  const metalValue = Math.round(price * 0.68);
  const diamondValue = Math.round(price * 0.22);
  const makingChargesOriginal = Math.round(price * 0.12 * 1.5);
  const makingChargesDiscounted = Math.round(price * 0.07);
  const subTotal = metalValue + diamondValue + makingChargesDiscounted;
  const gst = price - subTotal;

  // Add to cart handler
  const handleAddToCart = async () => {
    try {
      setIsAddingToCart(true);
      const pid = String(product._id || product.slug || "");
      if (!pid) {
        throw new Error("Product identifier missing");
      }
      await addItem({
        productId: pid,
        quantity: 1,
        price,
        name: productName,
        image: galleryImages[0] || "",
        variantName: `Size: ${selectedSize}`,
      });
      toast.success(`Added ${productName} (Size: ${selectedSize}) to Cart!`);
    } catch (err: unknown) {
      console.error("Failed to add to cart:", err);
      toast.error("Could not add item to cart. Please try again.");
    } finally {
      setIsAddingToCart(false);
    }
  };

  useEffect(() => {
    const handleTriggerAdd = () => {
      handleAddToCart();
    };
    window.addEventListener("trigger-add-to-cart", handleTriggerAdd);
    return () => {
      window.removeEventListener("trigger-add-to-cart", handleTriggerAdd);
    };
  });

  // Copy product link handler
  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      toast.success("Product link copied to clipboard!");
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  // Pincode check handler
  const handlePincodeCheck = () => {
    if (/^\d{6}$/.test(pincode.trim())) {
      setPincodeStatus("valid");
    } else {
      setPincodeStatus("invalid");
    }
  };


  return (
    <div className="w-full bg-white text-neutral-900 pb-12 pt-3">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* ── Breadcrumb Trail ── */}
        <nav
          aria-label="Breadcrumb navigation"
          className="flex items-center gap-1.5 text-[11.5px] sm:text-xs text-neutral-500 mb-3 sm:mb-5 font-sans"
        >
          <Link href="/" className="hover:text-[#740D20] transition-colors">
            Home
          </Link>
          <span className="text-neutral-300 font-normal">/</span>
          <Link
            href={`/categories/${categorySlug}`}
            className="hover:text-[#740D20] transition-colors capitalize"
          >
            {categoryName}
          </Link>
          <span className="text-neutral-300 font-normal">/</span>
          <span className="text-neutral-800 font-medium truncate max-w-[170px] sm:max-w-xs md:max-w-md">
            {productName}
          </span>
        </nav>

        {/* ── 2-Column PDP Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-start">
          {/* ══════════════════════════════════════════
              LEFT COLUMN: PRODUCT GALLERY
              - Mobile: Sliding carousel with snap scroll & dots (< lg)
              - Desktop: 2-column grid (>= lg)
              ══════════════════════════════════════════ */}
          <div className="lg:col-span-7">
            {/* ── Mobile Sliding Gallery (< lg) ── */}
            <div className="block lg:hidden relative w-full mb-2">
              <div
                ref={mobileSliderRef}
                onScroll={handleMobileScroll}
                className="flex w-full overflow-x-auto snap-x snap-mandatory scrollbar-none scroll-smooth rounded-xl"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {galleryItems.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      if (item.type === "image") setActiveImageModal(item.src);
                    }}
                    className="w-full shrink-0 snap-center relative aspect-square bg-[#FBFBFA] flex items-center justify-center p-3 cursor-pointer overflow-hidden border border-neutral-100 rounded-xl"
                  >
                    <div className="relative w-full h-full flex items-center justify-center">
                      {item.type === "video" ? (
                        <video
                          src={item.src}
                          poster={item.poster}
                          autoPlay
                          muted
                          loop
                          playsInline
                          controls
                          className="w-full h-full object-contain rounded-lg"
                        />
                      ) : (
                        <AppImage
                          src={item.src}
                          alt={`${productName} view ${index + 1}`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-contain"
                          priority={index === 0}
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Mobile Arrows (Overlayed) */}
              {galleryItems.length > 1 && (
                <>
                  {activeMobileSlide > 0 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        scrollToMobileSlide(activeMobileSlide - 1);
                      }}
                      aria-label="Previous image"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-neutral-800 shadow-md flex items-center justify-center backdrop-blur-xs transition-opacity cursor-pointer z-10"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  )}

                  {activeMobileSlide < galleryItems.length - 1 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        scrollToMobileSlide(activeMobileSlide + 1);
                      }}
                      aria-label="Next image"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-neutral-800 shadow-md flex items-center justify-center backdrop-blur-xs transition-opacity cursor-pointer z-10"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}

                  {/* Pagination Dots & Counter */}
                  <div className="flex items-center justify-between px-1 pt-2.5">
                    <div className="flex items-center gap-1.5">
                      {galleryItems.map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => scrollToMobileSlide(i)}
                          aria-label={`Go to slide ${i + 1}`}
                          className={cn(
                            "h-1.5 transition-all duration-300 rounded-full cursor-pointer",
                            activeMobileSlide === i
                              ? "w-6 bg-neutral-900"
                              : "w-1.5 bg-neutral-300 hover:bg-neutral-400"
                          )}
                        />
                      ))}
                    </div>

                    <span className="text-[11px] font-medium text-neutral-500 bg-neutral-100 rounded-full px-2 py-0.5">
                      {activeMobileSlide + 1} / {galleryItems.length}
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* ── Desktop 2-Column Gallery (>= lg) ── */}
            <div className="hidden lg:grid grid-cols-2 gap-3 sm:gap-4">
              {galleryItems.map((item, index) => (
                <div
                  key={index}
                  onClick={() => {
                    if (item.type === "image") setActiveImageModal(item.src);
                  }}
                  className={cn(
                    "relative aspect-square bg-[#FBFBFA] rounded-md overflow-hidden cursor-pointer border border-neutral-100 group shadow-2xs hover:shadow-sm transition-all",
                    galleryItems.length % 2 === 1 && index === galleryItems.length - 1
                      ? "col-span-1"
                      : ""
                  )}
                >
                  <div className="relative w-full h-full flex items-center justify-center p-2">
                    {item.type === "video" ? (
                      <video
                        src={item.src}
                        poster={item.poster}
                        autoPlay
                        muted
                        loop
                        playsInline
                        controls
                        className="w-full h-full object-contain rounded-sm"
                      />
                    ) : (
                      <AppImage
                        src={item.src}
                        alt={`${productName} view ${index + 1}`}
                        fill
                        sizes="(max-width: 1024px) 50vw, 30vw"
                        className="object-contain transition-transform duration-500 group-hover:scale-105"
                        priority={index < 2}
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ══════════════════════════════════════════
              RIGHT COLUMN: STICKY BUY BOX & DETAILS (5 COLS)
              ══════════════════════════════════════════ */}
          <div className="lg:col-span-5 lg:sticky lg:top-[calc(var(--storefront-header-height,4rem)+1.5rem)] space-y-4">
            {/* 1. Main Product Title Header — Styled with Fraunces font to match reference */}
            <div className="space-y-1 pb-1">
              <h1
                style={{ fontFamily: '"Fraunces", ui-serif, Georgia, serif' }}
                className="font-fraunces font-normal text-[20px] sm:text-[24px] lg:text-[27px] text-[#413F3A] tracking-normal leading-[1.28]"
              >
                {productName}
              </h1>
              {sku && (
                <p className="text-[11px] sm:text-[12px] font-sans font-normal text-[#56544E] tracking-[0.04em] uppercase">
                  SKU ID : {sku}
                </p>
              )}
            </div>

            {/* 2. Price & Social Action Row */}
            <div className="flex items-center justify-between gap-4 pt-0.5">
              <div className="flex items-baseline gap-2">
                <span className="font-sans text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
                  ₹{price.toLocaleString("en-IN")}
                </span>
                {product.compareAtPrice && product.compareAtPrice > price && (
                  <span className="text-sm text-neutral-400 line-through">
                    ₹{product.compareAtPrice.toLocaleString("en-IN")}
                  </span>
                )}
              </div>

              {/* Share & Wishlist Icons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  aria-label="Share product"
                  title="Copy link"
                  className="w-9 h-9 rounded-[13px] border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-black hover:border-neutral-400 transition-colors cursor-pointer"
                >
                  {isCopied ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Share2 className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleToggleWishlist}
                  aria-label="Add to wishlist"
                  title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                  className="w-9 h-9 rounded-[13px] border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-[#8C6514] hover:border-neutral-400 transition-colors cursor-pointer"
                >
                  <Heart
                    className={cn(
                      "w-4 h-4",
                      isWishlisted ? "fill-rose-500 text-rose-500" : ""
                    )}
                  />
                </button>
              </div>
            </div>

            {/* 3. Gold Coin Promotional Pill */}
            <div>
              <span className="inline-block bg-[#F5EEDC] text-[#8C6514] text-[11px] sm:text-xs font-semibold px-3 py-1 rounded-[13px]">
                Free 24KT Gold Coin on ₹50K
              </span>
            </div>

            {/* 4. Size Selector & Size Chart */}
            <div className="flex items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2.5">
                <label htmlFor="bangle-size" className="text-xs font-medium text-neutral-800">
                  Select Size
                </label>
                <div className="relative">
                  <select
                    id="bangle-size"
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                    className="h-10 pl-3.5 pr-8 rounded-[13px] sm:rounded-[14px] border border-neutral-300 bg-white text-xs font-semibold text-neutral-900 focus:outline-none focus:border-neutral-900 cursor-pointer appearance-none"
                  >
                    <option value="2.2">2.2 (2-2/16&quot;)</option>
                    <option value="2.4">2.4 (2-4/16&quot;)</option>
                    <option value="2.5">2.5 (2-5/16&quot;)</option>
                    <option value="2.6">2.6 (2-6/16&quot;)</option>
                    <option value="2.8">2.8 (2-8/16&quot;)</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-neutral-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Size Chart Button — rounded like search bar */}
              <button
                type="button"
                onClick={() => setIsSizeChartOpen(true)}
                className="h-10 flex items-center gap-1.5 text-xs font-medium text-neutral-800 hover:text-black border border-neutral-300 rounded-[13px] sm:rounded-[14px] px-3.5 hover:bg-neutral-50 transition-colors cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5 text-neutral-600" />
                <span>Size Chart</span>
              </button>
            </div>

            {/* 5. Pincode Availability Card */}
            <div className="border border-neutral-200 rounded-[14px] p-3.5 bg-[#FAF9F6]/50 space-y-2.5">
              {/* Pincode Input Row */}
              <div className="relative flex items-center">
                <MapPin className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter Pincode"
                  value={pincode}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, "");
                    setPincode(val);
                    if (val.length === 6) {
                      setPincodeStatus("valid");
                    } else {
                      setPincodeStatus("idle");
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handlePincodeCheck();
                    }
                  }}
                  className="w-full h-11 pl-9 pr-24 rounded-[13px] sm:rounded-[14px] border border-neutral-300 bg-white text-xs text-neutral-900 focus:outline-none focus:border-neutral-900 transition-colors"
                />
                <button
                  type="button"
                  onClick={handlePincodeCheck}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-white bg-black hover:bg-neutral-800 px-4 py-2 rounded-[11px] transition-colors cursor-pointer"
                >
                  Check
                </button>
              </div>

              {pincodeStatus === "valid" ? (
                <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-[11px] p-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>Available</span>
                </div>
              ) : pincodeStatus === "invalid" ? (
                <p className="text-[11px] font-medium text-rose-600 pl-1">
                  Please enter a valid 6-digit Indian PIN code
                </p>
              ) : null}
            </div>

            {/* 6. Primary Action: ADD TO CART Button — rounded like search bar */}
            <div>
              <button
                type="button"
                data-action="add-to-cart"
                id="add-to-cart-button"
                onClick={handleAddToCart}
                disabled={isAddingToCart}
                className="w-full bg-black hover:bg-neutral-900 text-white font-bold text-sm tracking-widest uppercase py-4 rounded-[13px] sm:rounded-[14px] shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 active:scale-[0.99]"
              >
                {isAddingToCart ? "Adding..." : "ADD TO CART"}
              </button>
            </div>

            {/* 7. Jewels Ecstasy Promises (6 Circular Icons) */}
            <div className="pt-5 border-t border-neutral-200">
              <h3 className="font-serif text-base sm:text-lg font-bold text-neutral-900 text-center tracking-tight mb-4">
                Jewels Ecstasy Promises
              </h3>

              <div className="grid grid-cols-3 gap-y-4 gap-x-2 text-center">
                {/* 1. 7 Days Money Back */}
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 mb-1.5 bg-white shadow-2xs">
                    <RotateCcw className="w-5 h-5 text-neutral-800" />
                  </div>
                  <span className="text-[11px] font-medium text-neutral-800 leading-tight">
                    7 Days Money Back
                  </span>
                </div>

                {/* 2. 100% Natural Diamonds */}
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 mb-1.5 bg-white shadow-2xs">
                    <Gem className="w-5 h-5 text-neutral-800" />
                  </div>
                  <span className="text-[11px] font-medium text-neutral-800 leading-tight">
                    100% Natural Diamonds
                  </span>
                </div>

                {/* 3. Lifetime Exchange & Buyback */}
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 mb-1.5 bg-white shadow-2xs">
                    <RotateCcw className="w-5 h-5 text-neutral-800" />
                  </div>
                  <span className="text-[11px] font-medium text-neutral-800 leading-tight">
                    Lifetime Exchange & Buyback
                  </span>
                </div>

                {/* 4. Certified Jewellery */}
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 mb-1.5 bg-white shadow-2xs">
                    <Award className="w-5 h-5 text-neutral-800" />
                  </div>
                  <span className="text-[11px] font-medium text-neutral-800 leading-tight">
                    Certified Jewellery
                  </span>
                </div>

                {/* 5. BIS Hallmarked Gold Jewellery */}
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 mb-1.5 bg-white shadow-2xs">
                    <ShieldCheck className="w-5 h-5 text-neutral-800" />
                  </div>
                  <span className="text-[11px] font-medium text-neutral-800 leading-tight">
                    BIS Hallmarked Gold Jewellery
                  </span>
                </div>

                {/* 6. Free Shipping */}
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 mb-1.5 bg-white shadow-2xs">
                    <Truck className="w-5 h-5 text-neutral-800" />
                  </div>
                  <span className="text-[11px] font-medium text-neutral-800 leading-tight">
                    Free Shipping
                  </span>
                </div>
              </div>
            </div>

            {/* 8. Product Details Accordion Section */}
            <div className="pt-6 border-t border-neutral-200 space-y-3">
              <h3 className="font-serif text-lg font-bold text-neutral-900">
                Product Details
              </h3>

              {/* SKU & Actions */}
              <div className="flex items-center gap-2 text-xs text-neutral-600">
                <span className="font-bold text-neutral-800">SKU {sku}</span>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  title="Copy SKU / Link"
                  className="hover:text-black transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  title="Share"
                  className="hover:text-black transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Title & Narrative Description */}
              <h4
                style={{ fontFamily: '"Fraunces", ui-serif, Georgia, serif' }}
                className="font-fraunces font-normal text-base text-[#413F3A] leading-snug"
              >
                {productName}
              </h4>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Charming in its appeal, this design showcases thoughtful craftsmanship and refined detailing, creating a sophisticated jewel that elevates every occasion with effortless elegance and enduring charm.
              </p>

              {/* Two Pill Tabs */}
              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab("details")}
                  className={cn(
                    "text-xs font-bold px-4 py-2 rounded-[13px] transition-all cursor-pointer",
                    activeTab === "details"
                      ? "bg-[#222222] text-white shadow-2xs"
                      : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                  )}
                >
                  PRODUCT DETAILS
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("priceBreakup")}
                  className={cn(
                    "text-xs font-bold px-4 py-2 rounded-[13px] transition-all cursor-pointer",
                    activeTab === "priceBreakup"
                      ? "bg-[#222222] text-white shadow-2xs"
                      : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                  )}
                >
                  PRICE BREAKUP
                </button>
              </div>

              {/* Tab 1: Product Details Specifications */}
              {activeTab === "details" ? (
                <div className="pt-2 text-xs space-y-3">
                  <div className="grid grid-cols-2 gap-4 pb-2 border-b border-neutral-200">
                    {/* Gold Column */}
                    <div>
                      <h5 className="font-bold text-neutral-900 pb-1 border-b border-neutral-300 mb-2">
                        Gold
                      </h5>
                      <table className="w-full text-neutral-700 space-y-1">
                        <tbody>
                          <tr>
                            <td className="py-1 text-neutral-500">Purity</td>
                            <td className="py-1 font-semibold text-neutral-900 text-right">{goldPurity}</td>
                          </tr>
                          <tr>
                            <td className="py-1 text-neutral-500">Colour</td>
                            <td className="py-1 font-semibold text-neutral-900 text-right">{goldColour}</td>
                          </tr>
                          <tr>
                            <td className="py-1 text-neutral-500">Weight</td>
                            <td className="py-1 font-semibold text-neutral-900 text-right">{goldWeight}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    {/* Diamond Column */}
                    <div>
                      <h5 className="font-bold text-neutral-900 pb-1 border-b border-neutral-300 mb-2">
                        Diamond
                      </h5>
                      <table className="w-full text-neutral-700 space-y-1">
                        <tbody>
                          <tr>
                            <td className="py-1 text-neutral-500">Type</td>
                            <td className="py-1 font-semibold text-neutral-900 text-right">{diamondType}</td>
                          </tr>
                          <tr>
                            <td className="py-1 text-neutral-500">Weight</td>
                            <td className="py-1 font-semibold text-neutral-900 text-right">{diamondWeight}</td>
                          </tr>
                          <tr>
                            <td className="py-1 text-neutral-500">No. Pcs</td>
                            <td className="py-1 font-semibold text-neutral-900 text-right">{diamondPieces}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Dimensions Row */}
                  <div>
                    <h5 className="font-bold text-neutral-900 pb-1 border-b border-neutral-300 mb-2">
                      Dimensions
                    </h5>
                    <div className="flex items-center justify-between text-neutral-700 py-1">
                      <span className="text-neutral-500">Gross Weight</span>
                      <span className="font-semibold text-neutral-900">{grossWeight}</span>
                    </div>
                  </div>
                </div>
              ) : (
                /* Tab 2: Price Breakup */
                <div className="pt-2 text-xs">
                  <table className="w-full text-neutral-800">
                    <tbody className="divide-y divide-neutral-200">
                      <tr>
                        <td className="py-2 text-neutral-600">Gold Value ({goldWeight} {goldPurity})</td>
                        <td className="py-2 text-right font-semibold">₹{metalValue.toLocaleString("en-IN")}</td>
                      </tr>
                      <tr>
                        <td className="py-2 text-neutral-600">Diamond Value ({diamondWeight} {diamondType})</td>
                        <td className="py-2 text-right font-semibold">₹{diamondValue.toLocaleString("en-IN")}</td>
                      </tr>
                      <tr>
                        <td className="py-2 text-neutral-600">
                          Making Charges
                          <span className="block text-[10px] text-emerald-700 font-semibold">Special Offer 50% Off</span>
                        </td>
                        <td className="py-2 text-right">
                          <span className="line-through text-neutral-400 mr-1.5 text-[11px]">
                            ₹{makingChargesOriginal.toLocaleString("en-IN")}
                          </span>
                          <span className="font-semibold text-neutral-900">
                            ₹{makingChargesDiscounted.toLocaleString("en-IN")}
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 text-neutral-600">Taxes (GST 3%)</td>
                        <td className="py-2 text-right font-semibold">₹{gst.toLocaleString("en-IN")}</td>
                      </tr>
                      <tr className="font-bold text-sm bg-neutral-50">
                        <td className="py-2.5 px-2 text-neutral-900">Grand Total</td>
                        <td className="py-2.5 px-2 text-right text-neutral-900">
                          ₹{price.toLocaleString("en-IN")}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Lightbox Image Modal ── */}
      {activeImageModal && (
        <div
          onClick={() => setActiveImageModal(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full aspect-square bg-white rounded-2xl overflow-hidden shadow-2xl p-4"
          >
            <button
              type="button"
              onClick={() => setActiveImageModal(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 bg-black/70 hover:bg-black text-white rounded-full flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <AppImage
              src={activeImageModal}
              alt="Product high resolution view"
              fill
              className="object-contain p-4"
            />
          </div>
        </div>
      )}

      {/* ── Size Guide Modal ── */}
      {isSizeChartOpen && (
        <div
          onClick={() => setIsSizeChartOpen(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => setIsSizeChartOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-neutral-100 text-neutral-500 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[10px] font-bold tracking-widest text-[#8C6514] uppercase">
              JEWELS ECSTASY GUIDE
            </span>
            <h3 className="font-serif text-xl font-bold text-neutral-900 mt-1 mb-4">
              Bangle & Bracelet Sizing Guide
            </h3>

            <div className="space-y-4 text-xs">
              <table className="w-full text-left border border-neutral-200 rounded-lg overflow-hidden">
                <thead className="bg-neutral-100 font-bold text-neutral-800">
                  <tr>
                    <th className="p-2.5">Indian Size</th>
                    <th className="p-2.5">Inner Diameter (mm)</th>
                    <th className="p-2.5">Circumference (inches)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-neutral-700">
                  <tr className={selectedSize === "2.2" ? "bg-amber-50/60 font-semibold" : ""}>
                    <td className="p-2.5">2.2 (2-2/16&quot;)</td>
                    <td className="p-2.5">54.0 mm</td>
                    <td className="p-2.5">6.68&quot;</td>
                  </tr>
                  <tr className={selectedSize === "2.4" ? "bg-amber-50/60 font-semibold" : ""}>
                    <td className="p-2.5">2.4 (2-4/16&quot;)</td>
                    <td className="p-2.5">57.2 mm</td>
                    <td className="p-2.5">7.07&quot;</td>
                  </tr>
                  <tr className={selectedSize === "2.5" ? "bg-amber-50/60 font-semibold" : ""}>
                    <td className="p-2.5">2.5 (2-5/16&quot;) ★</td>
                    <td className="p-2.5">58.7 mm</td>
                    <td className="p-2.5">7.26&quot;</td>
                  </tr>
                  <tr className={selectedSize === "2.6" ? "bg-amber-50/60 font-semibold" : ""}>
                    <td className="p-2.5">2.6 (2-6/16&quot;)</td>
                    <td className="p-2.5">60.3 mm</td>
                    <td className="p-2.5">7.46&quot;</td>
                  </tr>
                  <tr className={selectedSize === "2.8" ? "bg-amber-50/60 font-semibold" : ""}>
                    <td className="p-2.5">2.8 (2-8/16&quot;)</td>
                    <td className="p-2.5">63.5 mm</td>
                    <td className="p-2.5">7.85&quot;</td>
                  </tr>
                </tbody>
              </table>

              <div className="bg-[#FAF9F6] border border-neutral-200 rounded-lg p-3 space-y-1.5 text-neutral-700">
                <p className="font-bold text-neutral-900">How to Measure Your Wrist:</p>
                <p>1. Wrap a flexible tape or strip of paper around the widest part of your hand (knuckles compressed).</p>
                <p>2. Mark the point where the strip overlaps and measure the length in inches or millimeters.</p>
                <p>3. If between sizes, choose the larger size for a comfortable slip-on fit.</p>
              </div>

              <button
                type="button"
                onClick={() => setIsSizeChartOpen(false)}
                className="w-full bg-black text-white font-bold py-3 rounded-[13px] sm:rounded-[14px] text-xs hover:bg-neutral-900 transition-colors cursor-pointer"
              >
                Close Sizing Guide
              </button>
            </div>
          </div>
        </div>
      )}


    </div>
  );
}
