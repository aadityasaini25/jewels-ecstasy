"use client";

import { useEffect, useState } from "react";
import { AppImage } from "@/components/ui/app-image";
import Link from "@/components/language/link";
import { Tag, ExternalLink } from "lucide-react";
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
        "bg-white rounded-md overflow-hidden flex flex-col group border border-[#EBE3D7]/70 shadow-2xs hover:shadow-xs transition-shadow min-w-0 snap-start h-full",
        className
      )}
    >
      {/* 1. Image Container */}
      <div className="relative aspect-square w-full bg-[#F8F8F8] overflow-hidden flex items-center justify-center p-2.5 sm:p-3">
        {/* Top-Left Badges: Mint New badge + Try-On pill */}
        <div className="absolute top-2 left-2 z-10 flex items-center gap-1.5 flex-wrap max-w-[85%]">
          {/* Mint-Green "🏷️ New •" Tag Ribbon */}
          <div className="flex items-center gap-1 bg-gradient-to-r from-[#D8F8E1] via-[#D1F5EE] to-[#C9F3F2] border border-[#9DE0C1] text-[#145C32] font-semibold text-[9.5px] px-1.5 py-0.5 rounded-xs shadow-2xs">
            <Tag className="w-2.5 h-2.5 text-[#145C32]" />
            <span>New</span>
            <span className="w-1.5 h-1.5 rounded-full bg-white ml-0.5 border border-[#9DE0C1]/60 shrink-0" />
          </div>

          {/* + Try-On Pill Badge */}
          <div className="flex items-center gap-0.5 bg-white/95 border border-[#D5CBC0] text-[#222222] text-[9.5px] font-medium px-1.5 py-0.5 rounded-xs shadow-2xs">
            <span className="font-bold text-[#8A1528] text-[10px] leading-none">+</span>
            <span>Try-On</span>
          </div>
        </div>

        {/* Top-Right: Wishlist Heart */}
        <JewelryWishlistHeart productId={product._id} />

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
            className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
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
              className="p-1 rounded text-[#71717A] hover:text-[#8A1528] bg-white/70 hover:bg-white backdrop-blur-xs transition-colors focus:outline-none shadow-2xs cursor-pointer"
            >
              <ExternalLink className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Card Meta */}
      <div className="pt-2 pb-2.5 px-2 flex flex-col flex-1 justify-between">
        <div>
          {/* Price Row */}
          <div className="flex items-baseline gap-1.5 leading-none">
            <span className="font-sans text-[13.5px] sm:text-[14.5px] font-bold text-black tracking-tight">
              {formattedPrice}
            </span>
            {formattedComparePrice && (
              <span className="font-sans text-[11px] text-[#71717A] line-through font-normal">
                {formattedComparePrice}
              </span>
            )}
          </div>

          {/* Discount / Offer Row */}
          <div className="flex items-center text-[10.5px] font-bold text-[#008A12] leading-tight mt-1">
            <span>50% Off</span>
            <span className="font-normal text-[#1B5E20] ml-1">on Making Value</span>
          </div>

          {/* Product Title */}
          <Link
            href={href}
            className="mt-1 block font-sans text-[12px] sm:text-[12.5px] text-[#27272A] font-normal line-clamp-2 leading-snug min-h-[2.5em] hover:text-[#8A1528] transition-colors"
            title={product.name}
          >
            {product.name}
          </Link>
        </div>
      </div>
    </div>
  );
}
