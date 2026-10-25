"use client";

import { useState } from "react";
import {
  ShieldCheck,
  RotateCcw,
  Gem,
  Truck,
  MapPin,
  Info,
  Check,
  Ruler,
  Scale,
  Award,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Gift,
  BookOpen,
  Store,
  Star,
  Crown,
  Video,
  Clock,
  ShoppingBag,
} from "lucide-react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface JewelryPDPFeaturesProps {
  productName: string;
  price: number;
  compareAtPrice?: number;
  sku?: string;
  currencySymbol?: string;
}

export function JewelryPurityBadge({
  purity = "22KT YELLOW GOLD",
  hallmark = "BIS HUID CERTIFIED",
}: {
  purity?: string;
  hallmark?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 pt-1 pb-1">
      <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#800020]/10 px-2.5 py-1 text-[11px] font-bold tracking-wider text-[#800020] uppercase border border-[#800020]/20">
        <Award className="h-3.5 w-3.5 text-[#800020]" />
        {purity}
      </span>
      <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#C5A880]/15 px-2.5 py-1 text-[11px] font-bold tracking-wider text-[#7A5826] uppercase border border-[#C5A880]/30">
        <ShieldCheck className="h-3.5 w-3.5 text-[#7A5826]" />
        {hallmark}
      </span>
    </div>
  );
}

export function JewelryPriceBreakup({
  price,
  currencySymbol = "₹",
}: {
  price: number;
  currencySymbol?: string;
}) {
  return null;
}

export function JewelryWeightPills({
  price,
}: {
  price: number;
}) {
  return null;
}

/**
 * 4 Mini Trust Tags rendered directly under the price in a 2x2 grid
 * matching Joyalukkas reference screenshot:
 * 1. Make to order
 * 2. BIS Hallmarked
 * 3. Hassle Free Return
 * 4. Insured Delivery
 */
export function JewelryMiniTrustTags() {
  const miniTags = [
    {
      title: "Make to order",
      icon: (
        <svg className="w-4 h-4 text-[#A01633] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      ),
    },
    {
      title: "BIS Hallmarked",
      icon: (
        <svg className="w-4 h-4 text-[#A01633] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ),
    },
    {
      title: "Hassle Free Return",
      icon: (
        <svg className="w-4 h-4 text-[#A01633] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <polyline points="1 4 1 10 7 10" />
          <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
        </svg>
      ),
    },
    {
      title: "Insured Delivery",
      icon: (
        <svg className="w-4 h-4 text-[#A01633] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="1" y="3" width="15" height="13" />
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-2 py-3 border-y border-[#E8E2D9]/70 my-2.5">
      {miniTags.map((tag, idx) => (
        <div key={idx} className="flex items-center gap-2 text-xs font-medium text-[#1C140D]">
          {tag.icon}
          <span>{tag.title}</span>
        </div>
      ))}
    </div>
  );
}

/**
 * Pincode delivery checker matching Joyalukkas reference layout.
 */
export function JewelryPincodeChecker() {
  const [pincode, setPincode] = useState("");
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState("");

  const handleCheck = () => {
    if (!/^\d{6}$/.test(pincode.trim())) {
      setError("Please enter a valid 6-digit PIN code");
      setChecked(false);
      return;
    }
    setError("");
    setChecked(true);
  };

  return (
    <div className="space-y-1.5 pt-2 pb-1">
      <label className="text-xs font-medium text-[#1C140D] flex items-center gap-1.5">
        <span>Enter Delivery Pincode</span>
      </label>

      <div className="relative flex items-center">
        <Input
          type="text"
          maxLength={6}
          placeholder="110001"
          value={pincode}
          onChange={(e) => {
            setPincode(e.target.value.replace(/\D/g, ""));
            setChecked(false);
            setError("");
          }}
          className="h-10 pr-24 pl-3 text-xs bg-white border-[#E8E2D9] rounded-md focus-visible:ring-[#A01633]"
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
          <MapPin className="h-4 w-4 text-[#A01633]" />
          <button
            type="button"
            onClick={handleCheck}
            className="text-xs font-bold text-[#A01633] hover:text-[#7A0D23] px-1 transition-colors uppercase tracking-wider"
          >
            Check
          </button>
        </div>
      </div>

      {error ? (
        <p className="text-[11px] font-medium text-rose-600 pl-0.5">{error}</p>
      ) : null}

      {checked ? (
        <div className="rounded-md bg-emerald-50 border border-emerald-200/80 p-2.5 text-[11px] text-emerald-800">
          <div className="flex items-center gap-1.5 font-bold">
            <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            <span>Delivery available to {pincode}</span>
          </div>
        </div>
      ) : (
        <p className="text-[11px] text-[#A01633] font-medium pl-0.5">
          Please enter Pincode
        </p>
      )}
    </div>
  );
}

/**
 * Plan a video consultation removed as requested.
 */
export function JewelryVideoConsultationCard() {
  return null;
}

/**
 * 4 Benefit cards in a 2x2 grid matching the Joyalukkas reference screenshot:
 * 1. 100% Certified
 * 2. Gold BIS Jewellery
 * 3. Lifetime Product Service
 * 4. 14-Days return
 */
export function JewelryTrustPillars() {
  const pillars = [
    {
      titleTop: "100%",
      titleBottom: "Certified",
      icon: (
        <svg className="w-5 h-5 text-[#A01633]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="8" r="6" />
          <path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12" />
        </svg>
      ),
    },
    {
      titleTop: "Gold BIS",
      titleBottom: "Jewellery",
      icon: (
        <svg className="w-5 h-5 text-[#A01633]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ),
    },
    {
      titleTop: "Lifetime",
      titleBottom: "Product Service",
      icon: (
        <svg className="w-5 h-5 text-[#A01633]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M6 3h12l4 6-10 12L2 9z" />
          <path d="M12 21L7.5 9 11 3" />
          <path d="M12 21l4.5-12L13 3" />
        </svg>
      ),
    },
    {
      titleTop: "14-Days",
      titleBottom: "return",
      icon: (
        <svg className="w-5 h-5 text-[#A01633]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-2.5 my-3">
      {pillars.map((item, idx) => (
        <div
          key={idx}
          className="flex items-center gap-2.5 p-3 rounded-lg border border-[#F2D6DC] bg-[#FFFBF9] hover:border-[#A01633]/40 transition-colors"
        >
          <div className="w-9 h-9 rounded-full bg-white border border-[#F2D6DC] flex items-center justify-center shrink-0">
            {item.icon}
          </div>
          <div className="text-[11px] sm:text-xs font-bold text-[#1C140D] leading-tight">
            <div>{item.titleTop}</div>
            <div>{item.titleBottom}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Collapsible Product Details and Price Breakup accordions matching the reference screenshot.
 */
export interface JewelryPDPAccordionsProps {
  price?: number;
  productName?: string;
  currencySymbol?: string;
  sku?: string;
  metal?: string;
  purity?: string;
  diamondClarity?: string;
  diamondWeight?: string;
  grossWeight?: string;
  netGoldWeight?: string;
  gender?: string;
  occasion?: string;
  style?: string;
  attributes?: Array<{ name: string; value: string }>;
}

export function JewelryPDPAccordions({
  price = 38450,
  productName = "Loved Floral 18KT Yellow Gold Diamond Ring",
  currencySymbol = "₹",
  sku,
  metal,
  purity,
  diamondClarity,
  diamondWeight,
  grossWeight,
  netGoldWeight,
  gender,
  occasion,
  style,
  attributes = [],
}: JewelryPDPAccordionsProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [priceBreakupOpen, setPriceBreakupOpen] = useState(true);

  const getAttr = (names: string[], fallback: string = "") => {
    for (const n of names) {
      const found = attributes.find(
        (a) => a.name?.toLowerCase() === n.toLowerCase() || a.name?.toLowerCase().includes(n.toLowerCase())
      );
      if (found?.value) return found.value;
    }
    return fallback;
  };

  const finalSku = sku || getAttr(["Design No", "SKU"], "JE-RNG-FLORAL-01");
  const finalMetal = metal || getAttr(["Metal"], "18KT Yellow Gold");
  const finalPurity = purity || getAttr(["Purity"], "18KT (750 BIS Hallmarked)");
  const finalDiamondClarity = diamondClarity || getAttr(["Diamond Clarity", "Diamond Clarity & Color"], "SI Clarity, IJ Colour");
  const finalDiamondWeight = diamondWeight || getAttr(["Diamond Weight"], "0.32 Carat");
  const finalGrossWeight = grossWeight || getAttr(["Gross Weight"], "3.45 g");
  const finalNetGoldWeight = netGoldWeight || getAttr(["Net Gold Weight", "Net Weight"], "3.18 g");
  const finalGender = gender || getAttr(["Gender"], "Women");
  const finalOccasion = occasion || getAttr(["Occasion"], "Festive & Party Wear");
  const finalStyle = style || getAttr(["Style"], "Ladies Rings");
  const finalCertification = getAttr(["Certification"], "100% Certified by SGL / IGI & BIS Hallmarked");

  const isPlatinum = finalMetal.toLowerCase().includes("platinum");
  const hasDiamond = !finalDiamondWeight.toLowerCase().includes("none") && finalDiamondWeight !== "0" && finalDiamondWeight !== "-";

  const metalRatio = isPlatinum ? 0.72 : hasDiamond ? 0.68 : 0.82;
  const diamondRatio = hasDiamond ? 0.16 : 0;
  const makingRatio = 1 - metalRatio - diamondRatio;

  const metalValue = Math.round(price * metalRatio);
  const diamondValue = Math.round(price * diamondRatio);
  const makingChargesOriginal = Math.round(price * makingRatio * 1.5);
  const makingChargesDiscounted = Math.round(price * makingRatio);
  const subTotal = metalValue + diamondValue + makingChargesDiscounted;
  const gst = Math.round(subTotal * 0.03);
  const grandTotal = subTotal + gst;

  return (
    <div className="space-y-2.5 my-3 border-t border-[#E8E2D9] pt-3">
      {/* ── Accordion 1: Product Details ── */}
      <div className="rounded-lg border border-[#E8E2D9] overflow-hidden bg-white">
        <button
          type="button"
          onClick={() => setDetailsOpen(!detailsOpen)}
          className="w-full flex items-center justify-between p-3.5 text-left text-xs font-bold text-[#1C140D] hover:bg-[#FAF7F2]/50 transition-colors"
        >
          <span className="font-semibold text-sm">Product Details</span>
          {detailsOpen ? (
            <ChevronUp className="h-4 w-4 text-[#7A5826]" />
          ) : (
            <ChevronDown className="h-4 w-4 text-[#7A5826]" />
          )}
        </button>

        {detailsOpen && (
          <div className="p-3.5 pt-0 border-t border-[#E8E2D9] text-xs text-[#1C140D]">
            <table className="w-full text-left">
              <tbody className="divide-y divide-[#E8E2D9]/60">
                <tr>
                  <td className="py-2 text-muted-foreground w-1/3">Product Name</td>
                  <td className="py-2 font-medium">{productName}</td>
                </tr>
                <tr>
                  <td className="py-2 text-muted-foreground">Design No / SKU</td>
                  <td className="py-2 font-medium font-mono text-[11px] text-[#A01633]">{finalSku}</td>
                </tr>
                <tr>
                  <td className="py-2 text-muted-foreground">Metal</td>
                  <td className="py-2 font-medium">{finalMetal}</td>
                </tr>
                <tr>
                  <td className="py-2 text-muted-foreground">Purity</td>
                  <td className="py-2 font-medium">{finalPurity}</td>
                </tr>
                {hasDiamond && (
                  <>
                    <tr>
                      <td className="py-2 text-muted-foreground">Diamond Weight</td>
                      <td className="py-2 font-medium">{finalDiamondWeight}</td>
                    </tr>
                    <tr>
                      <td className="py-2 text-muted-foreground">Diamond Clarity & Color</td>
                      <td className="py-2 font-medium">{finalDiamondClarity}</td>
                    </tr>
                  </>
                )}
                <tr>
                  <td className="py-2 text-muted-foreground">Gross Weight</td>
                  <td className="py-2 font-medium">{finalGrossWeight}</td>
                </tr>
                <tr>
                  <td className="py-2 text-muted-foreground">Net Gold Weight</td>
                  <td className="py-2 font-medium">{finalNetGoldWeight}</td>
                </tr>
                {finalStyle && (
                  <tr>
                    <td className="py-2 text-muted-foreground">Style</td>
                    <td className="py-2 font-medium">{finalStyle}</td>
                  </tr>
                )}
                <tr>
                  <td className="py-2 text-muted-foreground">Gender</td>
                  <td className="py-2 font-medium">{finalGender}</td>
                </tr>
                <tr>
                  <td className="py-2 text-muted-foreground">Occasion</td>
                  <td className="py-2 font-medium">{finalOccasion}</td>
                </tr>
                <tr>
                  <td className="py-2 text-muted-foreground">Certification</td>
                  <td className="py-2 font-medium text-[#0B7B3E]">{finalCertification}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── Accordion 2: Price Breakup (Expanded by default matching reference) ── */}
      <div className="rounded-lg border border-[#E8E2D9] overflow-hidden bg-white">
        <button
          type="button"
          onClick={() => setPriceBreakupOpen(!priceBreakupOpen)}
          className="w-full flex items-center justify-between p-3.5 text-left text-xs font-bold text-[#1C140D] hover:bg-[#FAF7F2]/50 transition-colors"
        >
          <span className="font-semibold text-sm">Price Breakup</span>
          {priceBreakupOpen ? (
            <ChevronUp className="h-4 w-4 text-[#7A5826]" />
          ) : (
            <ChevronDown className="h-4 w-4 text-[#7A5826]" />
          )}
        </button>

        {priceBreakupOpen && (
          <div className="p-3.5 pt-0 border-t border-[#E8E2D9] text-xs space-y-3">
            {/* Header row matching screenshot: COMPONENT | RATE | WEIGHT | VALUE */}
            <table className="w-full text-left text-xs">
              <thead className="text-[11px] font-semibold text-muted-foreground bg-[#FAF7F2] border-b border-[#E8E2D9]">
                <tr>
                  <th className="py-2 px-2.5">Component</th>
                  <th className="py-2 px-2.5">Rate</th>
                  <th className="py-2 px-2.5">Weight</th>
                  <th className="py-2 px-2.5 text-right">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E2D9]/60">
                <tr>
                  <td className="py-2 px-2.5 font-medium text-[#A01633]">
                    Metal
                    <span className="block text-[10px] text-muted-foreground font-normal">
                      {finalMetal}
                    </span>
                  </td>
                  <td className="py-2 px-2.5 text-muted-foreground text-[11px]">
                    {isPlatinum ? "₹4,200/g" : "₹6,850/g"}
                  </td>
                  <td className="py-2 px-2.5 font-medium">
                    {finalNetGoldWeight}
                  </td>
                  <td className="py-2 px-2.5 text-right font-semibold">
                    {currencySymbol} {metalValue.toLocaleString("en-IN")}
                  </td>
                </tr>
                {hasDiamond && (
                  <tr>
                    <td className="py-2 px-2.5 font-medium text-[#A01633]">
                      Diamond
                      <span className="block text-[10px] text-muted-foreground font-normal">
                        {finalDiamondClarity}
                      </span>
                    </td>
                    <td className="py-2 px-2.5 text-muted-foreground text-[11px]">
                      ₹55,000/ct
                    </td>
                    <td className="py-2 px-2.5 font-medium">
                      {finalDiamondWeight}
                    </td>
                    <td className="py-2 px-2.5 text-right font-semibold">
                      {currencySymbol} {diamondValue.toLocaleString("en-IN")}
                    </td>
                  </tr>
                )}
                <tr>
                  <td className="py-2 px-2.5 font-medium text-[#A01633]">
                    Making Charges
                    <span className="block text-[10px] text-[#0B7B3E] font-medium">
                      Flat 50% Off
                    </span>
                  </td>
                  <td className="py-2 px-2.5 text-muted-foreground text-[11px]">
                    Making
                  </td>
                  <td className="py-2 px-2.5 text-muted-foreground text-[11px]">
                    -
                  </td>
                  <td className="py-2 px-2.5 text-right">
                    <span className="line-through text-muted-foreground text-[10px] mr-1.5">
                      {currencySymbol} {makingChargesOriginal.toLocaleString("en-IN")}
                    </span>
                    <span className="font-semibold text-[#1C140D]">
                      {currencySymbol} {makingChargesDiscounted.toLocaleString("en-IN")}
                    </span>
                  </td>
                </tr>
                <tr className="bg-[#FAF7F2]/40 font-medium">
                  <td colSpan={3} className="py-2 px-2.5 text-[#1C140D]">
                    Sub Total
                  </td>
                  <td className="py-2 px-2.5 text-right font-semibold">
                    {currencySymbol} {subTotal.toLocaleString("en-IN")}
                  </td>
                </tr>
                <tr>
                  <td colSpan={3} className="py-2 px-2.5 font-medium text-[#A01633]">
                    Tax (GST 3%)
                  </td>
                  <td className="py-2 px-2.5 text-right font-semibold">
                    {currencySymbol} {gst.toLocaleString("en-IN")}
                  </td>
                </tr>
                <tr className="border-t-2 border-[#1C140D] font-bold text-sm bg-[#FFFBF9]">
                  <td colSpan={3} className="py-2.5 px-2.5 text-[#A01633]">
                    Grand Total
                  </td>
                  <td className="py-2.5 px-2.5 text-right text-[#A01633]">
                    {currencySymbol} {grandTotal.toLocaleString("en-IN")}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * PRODUCT STORY section matching Joyalukkas reference:
 * - Title: PRODUCT STORY
 * - Narrative copywriting
 * - Left: Technical CAD jewellery design blueprint
 * - Right: Certificate of Expertise guarantee card
 */
export function JewelryProductStory({
  productName = "Flora Yellow Diamond Ring",
  description = "",
}: {
  productName?: string;
  description?: string;
}) {
  return (
    <section className="my-10 space-y-4">
      <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#1C140D] tracking-wide uppercase">
        PRODUCT STORY
      </h2>
      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-3xl">
        {productName} intricately created with certified gold and luminous diamonds.
        An irresistible piece of handcrafted elegance, precision engineered with timeless symmetry to celebrate life&apos;s most cherished moments.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        {/* Left: Technical CAD Jewellery Blueprint Illustration */}
        <div className="rounded-xl border border-[#E8E2D9] bg-[#FAF7F2]/60 p-6 flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[220px]">
          <div className="absolute top-3 left-3 text-[10px] font-mono tracking-widest text-[#7A5826] uppercase">
            CAD DESIGN SCHEMATIC • REV 2.4
          </div>
          <svg
            className="w-36 h-36 text-[#7A5826]/70 my-2"
            viewBox="0 0 160 160"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            {/* Outer ring profile */}
            <circle cx="80" cy="80" r="54" strokeDasharray="3 3" />
            <circle cx="80" cy="80" r="50" strokeWidth="2" stroke="#A01633" />
            <circle cx="80" cy="80" r="42" />
            {/* Technical dimension lines */}
            <line x1="20" y1="80" x2="140" y2="80" strokeDasharray="2 2" stroke="#7A5826" />
            <line x1="80" y1="20" x2="80" y2="140" strokeDasharray="2 2" stroke="#7A5826" />
            {/* Diamond crown cluster */}
            <ellipse cx="80" cy="38" rx="14" ry="7" fill="#FFFBF9" stroke="#A01633" strokeWidth="1.5" />
            <circle cx="80" cy="38" r="3.5" fill="#C5A880" />
            <circle cx="72" cy="38" r="2.5" fill="#C5A880" />
            <circle cx="88" cy="38" r="2.5" fill="#C5A880" />
            {/* Dimension indicators */}
            <path d="M135 60 L145 60 L145 100 L135 100" />
          </svg>
          <div className="text-[11px] font-mono text-[#7A5826] tracking-wider">
            DIMENSION: Ø 16.5mm • 18KT ROSE GOLD
          </div>
        </div>

        {/* Right: CERTIFICATE OF EXPERTISE card */}
        <div className="rounded-xl border border-[#E8E2D9] bg-white p-6 flex flex-col justify-between shadow-xs relative">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-bold tracking-widest text-[#A01633] uppercase">
                JOYALUKKAS GUARANTEE
              </span>
              <h3 className="text-lg font-serif font-bold text-[#1C140D]">
                CERTIFICATE OF EXPERTISE
              </h3>
            </div>
            <div className="w-10 h-10 rounded-full bg-[#FAF7F2] border border-[#C5A880] flex items-center justify-center text-[#7A5826]">
              <Award className="w-5 h-5 text-[#A01633]" />
            </div>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed my-4">
            Joyalukkas guarantees every diamond and precious metal is conflict-free, 100% genuine and certified by Government of India authorized BIS testing centers and international gemological laboratories.
          </p>

          <div className="flex items-center justify-between border-t border-[#E8E2D9] pt-3 text-[11px] text-[#1C140D]">
            <span className="font-semibold">Lifetime Exchange & Buyback</span>
            <span className="font-mono text-xs text-[#A01633] font-bold">100% ASSURED</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * 3 Circular Experience Banners matching reference screenshot:
 * 1. Gift Something NEW
 * 2. Jewellery SPECIAL
 * 3. Visit the STORE
 */
export function JewelryExperiencePillars() {
  const experiences = [
    {
      title: "Gift Something NEW",
      desc: "Custom packaging & personalised note to make your gift extra special for your loved ones.",
      action: "Shop Now >",
      href: "/categories",
      icon: (
        <svg className="w-8 h-8 text-[#A01633]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="8" width="18" height="4" rx="1" />
          <path d="M12 8v13" />
          <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
          <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 4.8 0 0 1 12 8a4.8 4.8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
        </svg>
      ),
    },
    {
      title: "Jewellery SPECIAL",
      desc: "Discover our curated collection, crafted with care for life's precious moments.",
      action: "Discover Now >",
      href: "/categories",
      icon: (
        <svg className="w-8 h-8 text-[#A01633]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
          <path d="M6 6h10" />
          <path d="M6 10h10" />
        </svg>
      ),
    },
    {
      title: "Visit the STORE",
      desc: "Experience our collection in person. Find a store near you for personalised service.",
      action: "Visit Store >",
      href: "/contact",
      icon: (
        <svg className="w-8 h-8 text-[#A01633]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
    },
  ];

  return (
    <section className="my-10 rounded-2xl bg-[#FFF9F6] border border-[#F2D6DC] p-6 sm:p-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        {experiences.map((exp, idx) => (
          <div key={idx} className="flex flex-col items-center justify-between space-y-3 px-2">
            <div className="w-16 h-16 rounded-full bg-[#FCEFEA] border border-[#F2D6DC] shadow-xs flex items-center justify-center">
              {exp.icon}
            </div>
            <div className="space-y-1">
              <h4 className="text-base font-bold text-[#1C140D]">{exp.title}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-xs mx-auto">
                {exp.desc}
              </p>
            </div>
            <a
              href={exp.href}
              className="text-xs font-bold text-[#A01633] hover:text-[#7A0D23] transition-colors pt-1 block"
            >
              {exp.action}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * Product Review section matching Joyalukkas reference:
 * - Red star crown badge
 * - 0/5 rating
 * - 5 empty stars
 * - "Based on Reviews 0"
 * - "Be the first to review this product"
 * - "100% of customers recommend this to a friend"
 * - Crimson "Write a Review" button
 * - Rating breakdown bars
 * - Supercoins reward note
 */
export function JewelryPDPReviewsCard({
  rating = 0,
  reviewCount = 0,
}: {
  rating?: number;
  reviewCount?: number;
}) {
  const [writeModalOpen, setWriteModalOpen] = useState(false);

  return (
    <section id="reviews" className="my-10 space-y-4">
      <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#1C140D] tracking-wide">
        Product Review
      </h2>

      <div className="rounded-2xl border border-[#E8E2D9] bg-white p-6 sm:p-8 shadow-xs max-w-2xl mx-auto text-center space-y-5">
        {/* Crown star badge icon */}
        <div className="flex justify-center">
          <div className="w-12 h-12 rounded-full bg-[#FAF7F2] border border-[#F2D6DC] flex items-center justify-center text-[#A01633]">
            <Crown className="w-6 h-6 stroke-[1.5]" />
          </div>
        </div>

        {/* Rating and stars */}
        <div className="space-y-1">
          <div className="text-3xl font-serif font-bold text-[#1C140D]">
            {rating.toFixed(1)}/5
          </div>
          <div className="flex justify-center gap-1 text-muted-foreground/30">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.round(rating)
                    ? "fill-amber-500 text-amber-500"
                    : "text-muted-foreground/30"
                }`}
              />
            ))}
          </div>
          <p className="text-xs font-semibold text-[#1C140D] pt-1">
            Based on Reviews {reviewCount}
          </p>
          <p className="text-xs text-muted-foreground">
            Be the first to review this product
          </p>
          <p className="text-xs font-medium text-emerald-700">
            100% of customers recommend this to a friend
          </p>
        </div>

        {/* Primary CTA button */}
        <div>
          <button
            type="button"
            onClick={() => setWriteModalOpen(true)}
            className="w-full sm:w-auto px-8 py-3 rounded-md bg-[#A01633] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#800020] transition-colors shadow-sm"
          >
            Write a Review
          </button>
        </div>

        {/* Rating distribution breakdown */}
        <div className="border-t border-[#E8E2D9] pt-5 space-y-2 text-xs">
          <div className="text-[11px] text-muted-foreground mb-3">
            1-0 of {reviewCount} Reviews
          </div>

          {[5, 4, 3, 2, 1].map((stars) => (
            <div key={stars} className="flex items-center gap-3 max-w-sm mx-auto text-[11px]">
              <span className="w-12 text-right text-muted-foreground font-medium">
                {stars} Star
              </span>
              <div className="flex-1 h-1.5 rounded-full bg-[#FAF7F2] overflow-hidden border border-[#E8E2D9]/60">
                <div className="h-full bg-[#A01633] rounded-full w-0" />
              </div>
              <span className="w-8 text-left text-muted-foreground">0%</span>
            </div>
          ))}
        </div>

        {/* Supercoins reward notice */}
        <div className="rounded-lg bg-[#FAF7F2] border border-[#F2D6DC] p-3 text-[11px] text-[#A01633] font-medium">
          Review and Earn Supercoins for your review. (Only for Verified Buyers)
        </div>
      </div>

      {/* Review Dialog */}
      <Dialog open={writeModalOpen} onOpenChange={setWriteModalOpen}>
        <DialogContent className="max-w-md bg-white border border-[#E8E2D9] p-6 shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-serif text-[#1C140D]">
              Write a Review
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 text-xs pt-2">
            <p className="text-muted-foreground">
              Share your genuine feedback on quality, craftsmanship, and delivery. Only verified buyers can submit reviews.
            </p>
            <div className="space-y-2">
              <label className="font-semibold text-[#1C140D]">Your Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="p-1 hover:scale-110 transition-transform"
                  >
                    <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-[#1C140D]">Review Title</label>
              <Input placeholder="E.g. Exquisite craftsmanship, loved it!" className="text-xs" />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-[#1C140D]">Your Comments</label>
              <textarea
                rows={4}
                placeholder="Write your detailed experience with this jewellery piece..."
                className="w-full rounded-md border border-[#E8E2D9] p-2 text-xs focus:outline-hidden focus:ring-1 focus:ring-[#A01633]"
              />
            </div>
            <Button
              type="button"
              onClick={() => setWriteModalOpen(false)}
              className="w-full bg-[#A01633] text-white hover:bg-[#800020] text-xs font-bold uppercase"
            >
              Submit Review
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}

export function JewelryRingSizeGuideModal() {
  const [open, setOpen] = useState(false);

  const sizeChart = [
    { size: 10, diameter: "15.9 mm", circ: "50.0 mm" },
    { size: 11, diameter: "16.2 mm", circ: "50.9 mm" },
    { size: 12, diameter: "16.5 mm", circ: "51.8 mm" },
    { size: 13, diameter: "16.9 mm", circ: "53.1 mm" },
    { size: 14, diameter: "17.2 mm", circ: "54.0 mm" },
    { size: 15, diameter: "17.5 mm", circ: "55.0 mm" },
    { size: 16, diameter: "17.8 mm", circ: "55.9 mm" },
    { size: 17, diameter: "18.1 mm", circ: "56.9 mm" },
    { size: 18, diameter: "18.5 mm", circ: "58.1 mm" },
    { size: 20, diameter: "19.1 mm", circ: "60.0 mm" },
  ];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Trigger asChild>
        <button
          type="button"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#800020] hover:text-[#5e0017] hover:underline"
        >
          <Ruler className="h-3.5 w-3.5 text-[#C5A880]" />
          <span>Ring Size Guide</span>
        </button>
      </DialogPrimitive.Trigger>

      <DialogContent className="max-w-lg bg-white border border-[#E8E2D9] p-6 shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-lg font-serif text-[#1C140D]">
            Indian Standard Ring Size Chart
          </DialogTitle>
        </DialogHeader>

        <div className="mt-3 space-y-4 text-xs">
          <p className="text-muted-foreground">
            Wrap a string or strip of paper around the base of your intended finger, mark where it overlaps, and measure the length in millimeters to find your circumference.
          </p>

          <div className="rounded-md border border-[#E8E2D9] max-h-60 overflow-y-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF7F2] sticky top-0 border-b border-[#E8E2D9] text-[#7A5826] font-semibold">
                <tr>
                  <th className="py-2 px-3">Size (Indian)</th>
                  <th className="py-2 px-3">Inner Diameter</th>
                  <th className="py-2 px-3">Circumference</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E2D9]">
                {sizeChart.map((row) => (
                  <tr key={row.size} className="hover:bg-[#FAF7F2]/40">
                    <td className="py-2 px-3 font-bold text-[#800020]">Size {row.size}</td>
                    <td className="py-2 px-3 text-muted-foreground">{row.diameter}</td>
                    <td className="py-2 px-3 font-medium">{row.circ}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
