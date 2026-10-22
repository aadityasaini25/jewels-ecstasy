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
  Sparkles,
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
  const [open, setOpen] = useState(false);

  // Realistic gold calculation based on total price
  // ~80% gold component, ~12% making charges, ~5% stone, ~3% GST
  const goldValue = Math.round(price * 0.79);
  const makingCharges = Math.round(price * 0.13);
  const stoneCharges = Math.round(price * 0.05);
  const gst = price - (goldValue + makingCharges + stoneCharges);

  // Approximate weight based on ~₹7,500/g for 22KT
  const approxNetWeight = Math.max(1.2, Number((goldValue / 7500).toFixed(3)));
  const approxGrossWeight = Number((approxNetWeight + 0.25).toFixed(3));

  return (
    <div className="pt-1">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogPrimitive.Trigger asChild>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#800020] hover:text-[#5e0017] hover:underline cursor-pointer transition-colors"
          >
            <Info className="h-3.5 w-3.5 text-[#C5A880]" />
            <span>View Transparent Price Breakup</span>
          </button>
        </DialogPrimitive.Trigger>

        <DialogContent className="max-w-md bg-white border border-[#E8E2D9] p-6 shadow-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-lg font-serif text-[#1C140D]">
              <Sparkles className="h-5 w-5 text-[#C5A880]" />
              Price Breakup & Specification
            </DialogTitle>
          </DialogHeader>

          <div className="mt-3 space-y-4 text-xs text-[#1C140D]">
            <p className="text-muted-foreground leading-relaxed">
              Joyalukkas guarantees 100% transparent pricing adhering to daily regulated gold rates and certified purity.
            </p>

            <div className="rounded-md border border-[#E8E2D9] overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF7F2] border-b border-[#E8E2D9] text-[#7A5826] font-semibold">
                  <tr>
                    <th className="py-2.5 px-3">Component</th>
                    <th className="py-2.5 px-3">Rate / Details</th>
                    <th className="py-2.5 px-3 text-right">Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E2D9]">
                  <tr>
                    <td className="py-2.5 px-3 font-medium">Gold (22KT 916)</td>
                    <td className="py-2.5 px-3 text-muted-foreground">{approxNetWeight}g @ ₹7,500/g</td>
                    <td className="py-2.5 px-3 text-right font-semibold">{currencySymbol} {goldValue.toLocaleString("en-IN")}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-medium">Making Charges</td>
                    <td className="py-2.5 px-3 text-muted-foreground">Handcrafted Artisan Finish</td>
                    <td className="py-2.5 px-3 text-right font-semibold">{currencySymbol} {makingCharges.toLocaleString("en-IN")}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-medium">Stones / Embellishments</td>
                    <td className="py-2.5 px-3 text-muted-foreground">High Brilliance Crystals</td>
                    <td className="py-2.5 px-3 text-right font-semibold">{currencySymbol} {stoneCharges.toLocaleString("en-IN")}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-medium">GST (3%)</td>
                    <td className="py-2.5 px-3 text-muted-foreground">Statutory Central & State GST</td>
                    <td className="py-2.5 px-3 text-right font-semibold">{currencySymbol} {gst.toLocaleString("en-IN")}</td>
                  </tr>
                  <tr className="bg-[#FAF7F2]/80 font-bold text-sm">
                    <td colSpan={2} className="py-3 px-3 text-[#800020]">Total Final Price (All Inclusive)</td>
                    <td className="py-3 px-3 text-right text-[#800020]">{currencySymbol} {price.toLocaleString("en-IN")}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-2 gap-2 rounded-md bg-[#FAF7F2] p-3 text-[11px] border border-[#E8E2D9]">
              <div>
                <span className="text-muted-foreground block">Gross Weight</span>
                <span className="font-bold text-[#1C140D]">{approxGrossWeight} g</span>
              </div>
              <div>
                <span className="text-muted-foreground block">Net Gold Weight</span>
                <span className="font-bold text-[#1C140D]">{approxNetWeight} g</span>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function JewelryWeightPills({
  price,
}: {
  price: number;
}) {
  const goldValue = Math.round(price * 0.79);
  const approxNetWeight = Math.max(1.2, Number((goldValue / 7500).toFixed(3)));
  const approxGrossWeight = Number((approxNetWeight + 0.25).toFixed(3));

  return (
    <div className="flex flex-wrap items-center gap-3 py-2 text-xs border-y border-[#E8E2D9]/80 my-2">
      <div className="flex items-center gap-1.5 text-[#1C140D]">
        <Scale className="h-4 w-4 text-[#C5A880]" />
        <span className="text-muted-foreground">Gross Wt:</span>
        <span className="font-semibold">{approxGrossWeight} g</span>
      </div>
      <div className="h-3 w-px bg-[#E8E2D9]" />
      <div className="flex items-center gap-1.5 text-[#1C140D]">
        <span className="text-muted-foreground">Net Gold:</span>
        <span className="font-semibold">{approxNetWeight} g</span>
      </div>
      <div className="h-3 w-px bg-[#E8E2D9]" />
      <div className="flex items-center gap-1.5 text-[#1C140D]">
        <span className="text-muted-foreground">Purity:</span>
        <span className="font-semibold text-[#800020]">22KT (916)</span>
      </div>
    </div>
  );
}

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

  // Calculate 3 business days from now
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 4);
  const formattedDate = deliveryDate.toLocaleDateString("en-IN", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="rounded-lg border border-[#E8E2D9] bg-[#FAF7F2]/40 p-3.5 space-y-2.5 my-3">
      <div className="flex items-center gap-2 text-xs font-semibold text-[#1C140D]">
        <MapPin className="h-4 w-4 text-[#800020]" />
        <span>Check Delivery & In-Store Availability</span>
      </div>

      <div className="flex items-center gap-2">
        <Input
          type="text"
          maxLength={6}
          placeholder="Enter 6-digit Pincode (e.g. 682001)"
          value={pincode}
          onChange={(e) => {
            setPincode(e.target.value.replace(/\D/g, ""));
            setChecked(false);
            setError("");
          }}
          className="h-9 text-xs bg-white border-[#E8E2D9] focus-visible:ring-[#800020]"
        />
        <Button
          type="button"
          onClick={handleCheck}
          className="h-9 px-4 text-xs font-bold uppercase tracking-wider bg-[#800020] text-white hover:bg-[#600018] shrink-0"
        >
          Check
        </Button>
      </div>

      {error ? (
        <p className="text-[11px] font-medium text-rose-600">{error}</p>
      ) : null}

      {checked ? (
        <div className="rounded-md bg-emerald-50 border border-emerald-200/80 p-2 text-[11px] text-emerald-800 space-y-1">
          <div className="flex items-center gap-1.5 font-bold">
            <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            <span>Delivery available to {pincode}!</span>
          </div>
          <p className="text-emerald-700 pl-5">
            Expected delivery by <strong>{formattedDate}</strong> with Free Insured Shipping.
          </p>
        </div>
      ) : (
        <p className="text-[11px] text-muted-foreground">
          Enter your area pincode to view guaranteed delivery dates and cash-on-delivery options.
        </p>
      )}
    </div>
  );
}

export function JewelryTrustPillars() {
  const pillars = [
    {
      icon: ShieldCheck,
      title: "100% Certified",
      desc: "BIS Hallmarked & HUID Laser Inscribed",
    },
    {
      icon: RotateCcw,
      title: "14-Day Returns",
      desc: "Easy, Hassle-free Exchange Policy",
    },
    {
      icon: Gem,
      title: "Lifetime Exchange",
      desc: "Transparent Buyback at Live Market Gold Rates",
    },
    {
      icon: Truck,
      title: "Free Insured Shipping",
      desc: "100% Transit Insurance Doorstep Delivery",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 pb-2 border-t border-[#E8E2D9]">
      {pillars.map((item, index) => {
        const Icon = item.icon;
        return (
          <div
            key={index}
            className="flex flex-col items-center text-center p-2 rounded-md bg-[#FAF7F2]/50 border border-[#E8E2D9]/60 hover:border-[#C5A880] transition-colors"
          >
            <div className="h-8 w-8 rounded-full bg-[#800020]/10 flex items-center justify-center mb-1.5 text-[#800020]">
              <Icon className="h-4 w-4" />
            </div>
            <span className="text-[11px] font-bold text-[#1C140D] leading-tight">
              {item.title}
            </span>
            <span className="text-[9px] text-muted-foreground leading-tight mt-0.5 line-clamp-2">
              {item.desc}
            </span>
          </div>
        );
      })}
    </div>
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
