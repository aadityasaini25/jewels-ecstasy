"use client";

import { useEffect, useState } from "react";
import { AppImage } from "@/components/ui/app-image";
import Link from "@/components/language/link";
import { Tag, ExternalLink, Sparkles } from "lucide-react";
import { JewelryWishlistHeart } from "@/components/store/sections/jewelry-wishlist-heart";
import {
  FacebookGlyph,
  XGlyph,
  WhatsAppGlyph,
  PinterestGlyph,
} from "@/components/ui/brand-glyphs";
import { getPrimaryProductMedia } from "@/lib/products/card-media";
import type { ModernProduct } from "@/components/products/modern-product-card";
import { cn } from "@/lib/utils";

interface JoyalukkasProductCardProps {
  product: ModernProduct;
  locale?: string;
  className?: string;
}

export function JoyalukkasProductCard({
  product,
  locale = "en",
  className,
}: JoyalukkasProductCardProps) {
  const [isShareOpen, setIsShareOpen] = useState(false);

  // Close share popover on click outside
  useEffect(() => {
    if (!isShareOpen) return;
    const handleDocumentClick = (e: MouseEvent | TouchEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest?.("[data-share-container]")) {
        return;
      }
      setIsShareOpen(false);
    };
    document.addEventListener("mousedown", handleDocumentClick);
    document.addEventListener("touchstart", handleDocumentClick);
    return () => {
      document.removeEventListener("mousedown", handleDocumentClick);
      document.removeEventListener("touchstart", handleDocumentClick);
    };
  }, [isShareOpen]);

  // Extract clean image URL
  const primaryMedia = getPrimaryProductMedia(product);
  const rawImage =
    primaryMedia?.url ||
    product.images?.[0] ||
    "/placeholder.png";

  const imageUrl = rawImage.startsWith("http") || rawImage.startsWith("/")
    ? rawImage
    : `/${rawImage}`;

  // Price formatting in Indian Rupees without decimals
  const rawPrice = typeof product.price === "number" ? product.price : 0;
  const formattedPrice = `₹${Math.round(rawPrice).toLocaleString("en-IN")}`;

  const compareVal =
    typeof product.comparePrice === "number" && product.comparePrice > rawPrice
      ? product.comparePrice
      : rawPrice > 0
      ? Math.round(rawPrice * 1.2)
      : null;

  const formattedComparePrice = compareVal
    ? `₹${Math.round(compareVal).toLocaleString("en-IN")}`
    : null;

  const href = product.slug ? `/products/${product.slug}` : `/products/${product._id}`;

  const handleShare = (
    platform: "facebook" | "twitter" | "whatsapp" | "pinterest",
    e: React.MouseEvent,
  ) => {
    e.preventDefault();
    e.stopPropagation();

    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const cleanHref = href.startsWith("/") ? href : `/${href}`;
    const fullUrl = `${origin}${cleanHref}`;
    const title = product.name;
    const cleanImg = imageUrl.startsWith("/") ? imageUrl : `/${imageUrl}`;
    const shareImage = imageUrl.startsWith("http") ? imageUrl : `${origin}${cleanImg}`;

    let shareLink = "";
    switch (platform) {
      case "facebook":
        shareLink = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(fullUrl)}`;
        break;
      case "twitter":
        shareLink = `https://twitter.com/intent/tweet?url=${encodeURIComponent(fullUrl)}&text=${encodeURIComponent(title)}`;
        break;
      case "whatsapp":
        shareLink = `https://wa.me/?text=${encodeURIComponent(`${title} ${fullUrl}`)}`;
        break;
      case "pinterest":
        shareLink = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(fullUrl)}&media=${encodeURIComponent(shareImage)}&description=${encodeURIComponent(title)}`;
        break;
    }

    if (shareLink && typeof window !== "undefined") {
      window.open(shareLink, "_blank", "noopener,noreferrer,width=600,height=500");
    }
    setIsShareOpen(false);
  };

  return (
    <div
      className={cn(
        "bg-white flex flex-col group min-w-0 snap-start h-full",
        className
      )}
    >
      {/* 1. Image Container: Pure White, completely borderless */}
      <div className="relative aspect-square w-full bg-white overflow-hidden flex items-center justify-center border-0 shadow-none">
        {/* ✦ Try-On Badge (Top-Left) */}
        <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 z-10 flex items-center gap-1 bg-white/95 border-0 shadow-[0_1px_3px_rgba(0,0,0,0.08)] rounded-[3px] px-1.5 py-0.5 sm:px-2 text-[#111111] text-[10px] sm:text-[11px] font-medium tracking-tight">
          <Sparkles className="w-2.5 h-2.5 text-[#111111] shrink-0" />
          <span>Try-On</span>
        </div>

        {/* Top-Right: Wishlist Heart */}
        <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 z-10">
          <JewelryWishlistHeart productId={product._id} />
        </div>

        {/* Main Product Image (Clickable) */}
        <Link
          href={href}
          className="relative w-full h-full flex items-center justify-center focus:outline-none"
        >
          <AppImage
            src={imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Bottom-Right: Social Share Trigger & Popover */}
        <div
          data-share-container
          className="absolute bottom-1.5 right-1.5 z-20 flex items-center justify-end"
        >
          {isShareOpen ? (
            <div
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              className="flex items-center gap-1.5 bg-white/98 rounded-full shadow-[0_3px_14px_rgba(0,0,0,0.22)] border border-[#ECECEC] px-2 py-1 animate-in fade-in zoom-in-95 duration-150"
            >
              {/* Facebook */}
              <button
                type="button"
                onClick={(e) => handleShare("facebook", e)}
                className="w-6 h-6 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:scale-115 active:scale-95 transition-transform shadow-2xs focus:outline-none cursor-pointer"
                title="Share on Facebook"
                aria-label="Share on Facebook"
              >
                <FacebookGlyph className="w-3.5 h-3.5 fill-white" />
              </button>

              {/* X / Twitter */}
              <button
                type="button"
                onClick={(e) => handleShare("twitter", e)}
                className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center hover:scale-115 active:scale-95 transition-transform shadow-2xs focus:outline-none cursor-pointer"
                title="Share on X"
                aria-label="Share on X"
              >
                <XGlyph className="w-3 h-3 fill-white" />
              </button>

              {/* WhatsApp */}
              <button
                type="button"
                onClick={(e) => handleShare("whatsapp", e)}
                className="w-6 h-6 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-115 active:scale-95 transition-transform shadow-2xs focus:outline-none cursor-pointer"
                title="Share on WhatsApp"
                aria-label="Share on WhatsApp"
              >
                <WhatsAppGlyph className="w-3.5 h-3.5 fill-white" />
              </button>

              {/* Pinterest */}
              <button
                type="button"
                onClick={(e) => handleShare("pinterest", e)}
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
                setIsShareOpen(true);
              }}
              aria-label={`Share ${product.name}`}
              className="p-1 rounded-full text-[#71717A] hover:text-[#8A1528] bg-white/70 hover:bg-white backdrop-blur-xs transition-colors focus:outline-none shadow-2xs cursor-pointer opacity-0 group-hover:opacity-100"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Card Meta */}
      <div className="pt-2 sm:pt-2.5 flex flex-col text-left min-w-0">
        {/* Price Row */}
        <div className="flex items-baseline gap-1.5 leading-none">
          <span className="font-sans text-[14.5px] sm:text-[16px] font-bold text-[#111111] tracking-tight">
            {formattedPrice}
          </span>
        </div>

        {/* Product Title (Single-line truncated with ellipsis as in reference) */}
        <Link
          href={href}
          className="mt-1 sm:mt-1.5 font-sans text-[12px] sm:text-[12.5px] text-[#1A1A1A] font-normal truncate block leading-tight hover:text-[#740D20] transition-colors"
          title={product.name}
        >
          {product.name}
        </Link>

        {/* Green Promotional Tag (Exact ORRA match) */}
        <p className="mt-1 sm:mt-1.5 text-[10.5px] sm:text-[11.5px] font-medium text-[#008A00] tracking-tight leading-none truncate">
          Free 24KT Gold Coin on ₹50K
        </p>
      </div>
    </div>
  );
}
