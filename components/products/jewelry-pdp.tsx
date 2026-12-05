"use client";

import { useMemo, useState, useRef, useEffect } from "react";
import Link from "@/components/language/link";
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
  Banknote,
} from "lucide-react";
import { AppImage } from "@/components/ui/app-image";
import { useCartActions } from "@/hooks/use-cart";
import { useWishlist } from "@/hooks/use-wishlist";
import { toast } from "@/components/ui/toast-notification";
import { cn } from "@/lib/utils";
import { isProductAvailable } from "@/lib/products/stock-policy";

export interface JewelryPDPProps {
  product: {
    _id: string;
    name: string;
    slug: string;
    sku?: string;
    price: number;
    /** The admin's "compare at" (MRP) price. */
    comparePrice?: number;
    priceOnRequest?: boolean;
    stock?: number;
    inventory?: { tracked?: boolean; continueSellingWhenOutOfStock?: boolean };
    shipping?: { isPhysicalProduct?: boolean; countryOfOrigin?: string };
    options?: Array<{ name: string; values: Array<{ _id?: string; value: string }> }>;
    variants?: Array<{
      _id: string;
      name: string;
      sku?: string;
      price: number;
      comparePrice?: number;
      stock: number;
      attributes?: Array<{ name: string; value: string }>;
      /** How the admin stores a variant's choices (e.g. Color = Rose Gold). */
      optionValues?: Array<
        string | { optionId?: string; optionName?: string; value?: string } | null
      >;
      /** The variant's main image (a product media id). */
      mediaId?: string;
      /** Every image to show while this variant is selected, in order. */
      mediaIds?: string[];
    }>;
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
  /** Real store facts from the server (product-main.tsx), shown instead of fixed promises. */
  storeFacts?: {
    /** Days to request a return; null = no time limit; undefined = returns not offered. */
    returnWindowDays?: number | null;
    deliveryDays?: { min: number; max: number } | null;
    codAvailable?: boolean;
  };
}

const sameText = (a?: string, b?: string) =>
  (a || "").trim().toLowerCase() === (b || "").trim().toLowerCase();

export function JewelryPDP({ product, locale = "en", storeFacts }: JewelryPDPProps) {
  const { addItem } = useCartActions();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();

  // Variant options (e.g. Size, Metal) come from the product itself. A product
  // without variants has no selector at all.
  const options = useMemo(
    () => (product.options || []).filter((o) => o.name && o.values?.length),
    [product.options],
  );
  const variants = useMemo(() => product.variants || [], [product.variants]);
  const hasVariants = variants.length > 0 && options.length > 0;
  // A variant's value for one option. Variants built in the admin record it
  // in optionValues; older/imported ones in attributes. Reading only
  // attributes matched no admin-made variant, so every choice showed as
  // unavailable / out of stock.
  const variantValue = (
    variant: NonNullable<JewelryPDPProps["product"]["variants"]>[number],
    optionName: string,
  ) => {
    const optionIndex = (product.options || []).findIndex((o) =>
      sameText(o.name, optionName),
    );
    const structured = variant.optionValues || [];
    for (let index = 0; index < structured.length; index += 1) {
      const entry = structured[index];
      if (!entry) continue;
      if (typeof entry === "string") {
        if (index === optionIndex) return entry;
        continue;
      }
      const name = entry.optionName || product.options?.[index]?.name;
      if (sameText(name, optionName)) return entry.value || "";
    }
    return variant.attributes?.find((a) => sameText(a.name, optionName))?.value || "";
  };

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() => {
    if (!hasVariants) return {};
    const firstAvailable =
      variants.find((v) => isProductAvailable(product, v.stock)) || variants[0];
    return Object.fromEntries(options.map((o) => [o.name, variantValue(firstAvailable, o.name)]));
  });
  const selectedVariant = hasVariants
    ? variants.find((v) => options.every((o) => sameText(variantValue(v, o.name), selectedOptions[o.name])))
    : undefined;

  // Lightbox modal state
  const [activeImageModal, setActiveImageModal] = useState<string | null>(null);

  // Size chart modal state (bangle sizes — only offered for bangles/bracelets with a Size option)
  const [isSizeChartOpen, setIsSizeChartOpen] = useState(false);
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

  const price = (selectedVariant ? selectedVariant.price : product.price) || 0;
  const comparePrice = selectedVariant ? selectedVariant.comparePrice : product.comparePrice;
  const sku = (selectedVariant?.sku || product.sku || "").trim();
  const stock = selectedVariant ? selectedVariant.stock : product.stock;
  const inStock = isProductAvailable(product, stock);
  const priceOnRequest = Boolean(product.priceOnRequest);
  const needsVariantChoice = hasVariants && !selectedVariant;
  const productName = product.name || "";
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

  const handleToggleWishlist = async () => {
    const ok = isWishlisted
      ? await removeFromWishlist(product._id)
      : await addToWishlist(product._id);
    if (ok) {
      toast.success(isWishlisted ? "Removed from wishlist" : "Added to wishlist");
    } else {
      toast.error("Please sign in to save items to your wishlist.");
    }
  };

  // Product Gallery Images & Video — only this product's own images. A
  // product with no images shows one empty tile, never another product's.
  // A variant with its own images shows only those; otherwise every image.
  const variantImageIds = selectedVariant
    ? (selectedVariant.mediaIds?.length
        ? selectedVariant.mediaIds
        : selectedVariant.mediaId
          ? [selectedVariant.mediaId]
          : [])
    : [];
  const variantImages = variantImageIds
    .map((id) => product.media?.find((m) => m._id === id && m.url)?.url)
    .filter((url): url is string => Boolean(url));
  const rawImages =
    variantImages.length > 0
      ? variantImages
      : (product.images || []).filter(Boolean);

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
    : galleryImages.length > 0
    ? galleryImages.map((src) => ({ type: "image" as const, src }))
    : [{ type: "image", src: "" }];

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

  // No demo fallbacks: a spec the product doesn't define is left blank and
  // its row is hidden, so a new product never shows another item's specs.
  const goldPurity = getAttr(["Purity", "Gold Purity"], "");
  const goldColour = getAttr(["Colour", "Color", "Metal"], "");
  const goldWeight = getAttr(["Gold Weight", "Net Weight"], "");
  const diamondType = getAttr(["Diamond Type", "Clarity"], "");
  const diamondWeight = getAttr(["Diamond Weight", "Carat"], "");
  const diamondPieces = getAttr(["Diamond Pieces", "Pieces", "No. Pcs"], "");
  const grossWeight = getAttr(["Gross Weight"], "");
  const goldRows = [
    { label: "Purity", value: goldPurity },
    { label: "Colour", value: goldColour },
    { label: "Weight", value: goldWeight },
  ].filter((row) => row.value);
  const diamondRows = [
    { label: "Type", value: diamondType },
    { label: "Weight", value: diamondWeight },
    { label: "No. Pcs", value: diamondPieces },
  ].filter((row) => row.value);
  const hasSpecs = goldRows.length > 0 || diamondRows.length > 0 || Boolean(grossWeight);
  const goldSpecLabel = [goldWeight, goldPurity].filter(Boolean).join(" ");
  const diamondSpecLabel = [diamondWeight, diamondType].filter(Boolean).join(" ");

  // Add to cart handler
  const handleAddToCart = async () => {
    try {
      setIsAddingToCart(true);
      const pid = String(product._id || product.slug || "");
      if (!pid) {
        throw new Error("Product identifier missing");
      }
      if (needsVariantChoice) {
        throw new Error("This combination is not available. Please choose another option.");
      }
      await addItem({
        productId: pid,
        variantId: selectedVariant?._id,
        quantity: 1,
        price,
        name: productName,
        image: galleryImages[0] || "",
        variantName: selectedVariant?.name,
      });
      toast.success(
        selectedVariant ? `Added ${productName} (${selectedVariant.name}) to cart` : `Added ${productName} to cart`,
      );
    } catch (err: unknown) {
      console.error("Failed to add to cart:", err);
      const message = err instanceof Error && err.message ? err.message : "";
      toast.error(message || "Could not add item to cart. Please try again.");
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
  const handleCopyLink = async () => {
    if (typeof window === "undefined") return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      toast.success("Product link copied");
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      toast.error("Could not copy the link. Please copy it from the address bar.");
    }
  };

  const showBangleSizeGuide =
    /bangle|bracelet/i.test(`${product.category?.slug || ""} ${product.category?.name || ""}`) &&
    options.some((o) => /size/i.test(o.name));

  // What the store really offers, from its settings — nothing hard-coded.
  const facts: Array<{ icon: "returns" | "delivery" | "cod" | "secure"; label: string }> = [];
  if (storeFacts?.returnWindowDays !== undefined) {
    facts.push({
      icon: "returns",
      label: storeFacts.returnWindowDays === null ? "Easy Returns" : `${storeFacts.returnWindowDays}-Day Returns`,
    });
  }
  if (storeFacts?.deliveryDays) {
    const { min, max } = storeFacts.deliveryDays;
    facts.push({ icon: "delivery", label: min === max ? `Delivery in ${min} Days` : `Delivery in ${min}–${max} Days` });
  }
  if (storeFacts?.codAvailable) facts.push({ icon: "cod", label: "Cash on Delivery Available" });
  facts.push({ icon: "secure", label: "Secure Checkout" });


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
                    key={`${item.src}-${index}`}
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
                  key={`${item.src}-${index}`}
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
                {priceOnRequest ? (
                  <span className="font-sans text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                    Price on request
                  </span>
                ) : (
                  <>
                    <span className="font-sans text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
                      ₹{price.toLocaleString("en-IN")}
                    </span>
                    {comparePrice && comparePrice > price ? (
                      <span className="text-sm text-neutral-400 line-through">
                        ₹{comparePrice.toLocaleString("en-IN")}
                      </span>
                    ) : null}
                  </>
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

            {/* 3. Variant options (Size, Metal, …) — only what this product really offers */}
            {hasVariants && (
              <div className="space-y-2.5 pt-1">
                {options.map((option) => (
                  <div key={option.name} className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <label htmlFor={`option-${option.name}`} className="text-xs font-medium text-neutral-800">
                        {option.name}
                      </label>
                      <div className="relative">
                        <select
                          id={`option-${option.name}`}
                          value={selectedOptions[option.name] || ""}
                          onChange={(e) => {
                            setSelectedOptions((prev) => ({ ...prev, [option.name]: e.target.value }));
                            // The gallery may now hold this variant's own images.
                            setActiveMobileSlide(0);
                            mobileSliderRef.current?.scrollTo({ left: 0 });
                          }}
                          className="h-10 pl-3.5 pr-8 rounded-[13px] sm:rounded-[14px] border border-neutral-300 bg-white text-xs font-semibold text-neutral-900 focus:outline-none focus:border-neutral-900 cursor-pointer appearance-none"
                        >
                          {option.values.map((v) => (
                            <option key={v._id || v.value} value={v.value}>
                              {v.value}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 text-neutral-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>
                    {showBangleSizeGuide && /size/i.test(option.name) && (
                      <button
                        type="button"
                        onClick={() => setIsSizeChartOpen(true)}
                        className="h-10 flex items-center gap-1.5 text-xs font-medium text-neutral-800 hover:text-black border border-neutral-300 rounded-[13px] sm:rounded-[14px] px-3.5 hover:bg-neutral-50 transition-colors cursor-pointer"
                      >
                        <Ruler className="w-3.5 h-3.5 text-neutral-600" />
                        <span>Size Guide</span>
                      </button>
                    )}
                  </div>
                ))}
                {needsVariantChoice && (
                  <p className="text-[11px] font-medium text-rose-600">
                    This combination is not available. Please choose another option.
                  </p>
                )}
              </div>
            )}

            {/* 6. Primary Action: ADD TO CART Button — rounded like search bar */}
            <div>
              {priceOnRequest ? (
                <Link
                  href="/contact"
                  className="w-full bg-black hover:bg-neutral-900 text-white font-bold text-sm tracking-widest uppercase py-4 rounded-[13px] sm:rounded-[14px] shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-center gap-2"
                >
                  ENQUIRE NOW
                </Link>
              ) : (
                <button
                  type="button"
                  data-action="add-to-cart"
                  id="add-to-cart-button"
                  onClick={handleAddToCart}
                  disabled={isAddingToCart || !inStock || needsVariantChoice}
                  className="w-full bg-black hover:bg-neutral-900 text-white font-bold text-sm tracking-widest uppercase py-4 rounded-[13px] sm:rounded-[14px] shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-neutral-400 disabled:shadow-none"
                >
                  {isAddingToCart
                    ? "Adding..."
                    : needsVariantChoice
                    ? "UNAVAILABLE"
                    : !inStock
                    ? "OUT OF STOCK"
                    : "ADD TO CART"}
                </button>
              )}
            </div>

            {/* 7. Shopping with Jewels Ecstasy — facts from the store's own settings */}
            <div className="pt-5 border-t border-neutral-200">
              <h3 className="font-serif text-base sm:text-lg font-bold text-neutral-900 text-center tracking-tight mb-4">
                Shopping with Jewels Ecstasy
              </h3>
              <div
                className={cn(
                  "grid gap-y-4 gap-x-2 text-center",
                  facts.length >= 3 ? "grid-cols-3" : facts.length === 2 ? "grid-cols-2" : "grid-cols-1",
                )}
              >
                {facts.map((fact) => {
                  const Icon =
                    fact.icon === "returns" ? RotateCcw : fact.icon === "delivery" ? Truck : fact.icon === "cod" ? Banknote : ShieldCheck;
                  return (
                    <div key={fact.label} className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 mb-1.5 bg-white shadow-2xs">
                        <Icon className="w-5 h-5 text-neutral-800" />
                      </div>
                      <span className="text-[11px] font-medium text-neutral-800 leading-tight">{fact.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 8. Product Details Accordion Section */}
            <div className="pt-6 border-t border-neutral-200 space-y-3">
              <h3 className="font-serif text-lg font-bold text-neutral-900">
                Product Details
              </h3>

              {/* SKU & Actions */}
              <div className="flex items-center gap-2 text-xs text-neutral-600">
                {sku && <span className="font-bold text-neutral-800">SKU {sku}</span>}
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
              {product.description?.trim() ? (
                <div
                  className="rich-text-content text-xs text-neutral-600 leading-relaxed max-w-none [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-lg"
                  // Sanitized on the server (lib/products/storefront-product-detail.ts).
                  dangerouslySetInnerHTML={{ __html: product.description }}
                />
              ) : product.shortDescription?.trim() ? (
                <p className="text-xs text-neutral-600 leading-relaxed">{product.shortDescription}</p>
              ) : null}

              <h5 className="pt-2 text-xs font-bold tracking-wide text-neutral-900 uppercase">Specifications</h5>
              {/* Specifications from the product's own attributes */}
                <div className="pt-1 text-xs space-y-3">
                  {!hasSpecs && (
                    <p className="py-1 text-neutral-500">
                      Detailed specifications are available on request — please contact us.
                    </p>
                  )}
                  {(goldRows.length > 0 || diamondRows.length > 0) && (
                  <div className="grid grid-cols-2 gap-4 pb-2 border-b border-neutral-200">
                    {/* Gold Column */}
                    {goldRows.length > 0 && (
                    <div>
                      <h5 className="font-bold text-neutral-900 pb-1 border-b border-neutral-300 mb-2">
                        Gold
                      </h5>
                      <table className="w-full text-neutral-700 space-y-1">
                        <tbody>
                          {goldRows.map((row) => (
                            <tr key={row.label}>
                              <td className="py-1 text-neutral-500">{row.label}</td>
                              <td className="py-1 font-semibold text-neutral-900 text-right">{row.value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    )}

                    {/* Diamond Column */}
                    {diamondRows.length > 0 && (
                    <div>
                      <h5 className="font-bold text-neutral-900 pb-1 border-b border-neutral-300 mb-2">
                        Diamond
                      </h5>
                      <table className="w-full text-neutral-700 space-y-1">
                        <tbody>
                          {diamondRows.map((row) => (
                            <tr key={row.label}>
                              <td className="py-1 text-neutral-500">{row.label}</td>
                              <td className="py-1 font-semibold text-neutral-900 text-right">{row.value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    )}
                  </div>
                  )}

                  {product.shipping?.countryOfOrigin && (
                    <div className="flex items-center justify-between text-neutral-700 py-1">
                      <span className="text-neutral-500">Country of Origin</span>
                      <span className="font-semibold text-neutral-900">{product.shipping.countryOfOrigin}</span>
                    </div>
                  )}

                  {/* Dimensions Row */}
                  {grossWeight && (
                  <div>
                    <h5 className="font-bold text-neutral-900 pb-1 border-b border-neutral-300 mb-2">
                      Dimensions
                    </h5>
                    <div className="flex items-center justify-between text-neutral-700 py-1">
                      <span className="text-neutral-500">Gross Weight</span>
                      <span className="font-semibold text-neutral-900">{grossWeight}</span>
                    </div>
                  </div>
                  )}
                </div>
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
              Bangle Sizing Guide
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
                  <tr className={Object.entries(selectedOptions).find(([k]) => /size/i.test(k))?.[1] === "2.2" ? "bg-amber-50/60 font-semibold" : ""}>
                    <td className="p-2.5">2.2 (2-2/16&quot;)</td>
                    <td className="p-2.5">54.0 mm</td>
                    <td className="p-2.5">6.68&quot;</td>
                  </tr>
                  <tr className={Object.entries(selectedOptions).find(([k]) => /size/i.test(k))?.[1] === "2.4" ? "bg-amber-50/60 font-semibold" : ""}>
                    <td className="p-2.5">2.4 (2-4/16&quot;)</td>
                    <td className="p-2.5">57.2 mm</td>
                    <td className="p-2.5">7.07&quot;</td>
                  </tr>
                  <tr className={Object.entries(selectedOptions).find(([k]) => /size/i.test(k))?.[1] === "2.5" ? "bg-amber-50/60 font-semibold" : ""}>
                    <td className="p-2.5">2.5 (2-5/16&quot;) ★</td>
                    <td className="p-2.5">58.7 mm</td>
                    <td className="p-2.5">7.26&quot;</td>
                  </tr>
                  <tr className={Object.entries(selectedOptions).find(([k]) => /size/i.test(k))?.[1] === "2.6" ? "bg-amber-50/60 font-semibold" : ""}>
                    <td className="p-2.5">2.6 (2-6/16&quot;)</td>
                    <td className="p-2.5">60.3 mm</td>
                    <td className="p-2.5">7.46&quot;</td>
                  </tr>
                  <tr className={Object.entries(selectedOptions).find(([k]) => /size/i.test(k))?.[1] === "2.8" ? "bg-amber-50/60 font-semibold" : ""}>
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
