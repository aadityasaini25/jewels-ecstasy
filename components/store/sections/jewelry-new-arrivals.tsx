import Link from "@/components/language/link";
import { AppImage } from "@/components/ui/app-image";
import { JewelryWishlistHeart } from "./jewelry-wishlist-heart";
import { connectDB } from "@/lib/db";
import { Product } from "@/models/product.model";
import { cn } from "@/lib/utils";

interface JewelryNewArrivalsProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

interface ReferenceProductCard {
  id: string;
  name: string;
  displayName: string;
  href: string;
  price: number;
  priceFormatted: string;
  comparePrice?: number;
  comparePriceFormatted?: string;
  image: string;
  offer: string;
}

const FALLBACK_PRODUCTS: ReferenceProductCard[] = [
  {
    id: "aura-delicate-diamond-daily-wear-ring",
    name: "Aura Delicate 18KT Diamond Daily Wear Ring",
    displayName: "Aura Delicate 18KT Diamond…",
    href: "/products/aura-delicate-diamond-daily-wear-ring",
    price: 38500,
    priceFormatted: "₹38,500",
    comparePrice: 44000,
    comparePriceFormatted: "₹44,000",
    image: "/images/products/b2b-samples/aura-delicate-diamond-daily-wear-ring/aura-delicate-diamond-daily-wear-ring-v2-1.webp",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "valentine-heart-diamond-pendant-necklace",
    name: "Valentine Heart 18KT Diamond Pendant Necklace",
    displayName: "Valentine Heart 18KT Diamon…",
    href: "/products/valentine-heart-diamond-pendant-necklace",
    price: 49800,
    priceFormatted: "₹49,800",
    comparePrice: 56500,
    comparePriceFormatted: "₹56,500",
    image: "/images/products/b2b-samples/valentine-heart-diamond-pendant-necklace/valentine-heart-diamond-pendant-necklace-v2-1.webp",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "shimmer-huggie-diamond-hoop-earrings",
    name: "Shimmer Huggie 18KT Diamond Hoop Earrings",
    displayName: "Shimmer Huggie 18KT Diamond…",
    href: "/products/shimmer-huggie-diamond-hoop-earrings",
    price: 59500,
    priceFormatted: "₹59,500",
    comparePrice: 68000,
    comparePriceFormatted: "₹68,000",
    image: "/images/products/b2b-samples/shimmer-huggie-diamond-hoop-earrings/shimmer-huggie-diamond-hoop-earrings-v2-1.webp",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "timeless-solitaire-diamond-pendant",
    name: "Timeless Solitaire 18KT Diamond Pendant",
    displayName: "Timeless Solitaire 18KT Dia…",
    href: "/products/timeless-solitaire-diamond-pendant",
    price: 115000,
    priceFormatted: "₹1,15,000",
    comparePrice: 130000,
    comparePriceFormatted: "₹1,30,000",
    image: "/images/products/b2b-samples/timeless-solitaire-diamond-pendant/timeless-solitaire-diamond-pendant-v2-1.webp",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
  {
    id: "crown-solitaire-diamond-ring",
    name: "Crown Solitaire 18KT Diamond Ring (1.50 Ct)",
    displayName: "Crown Solitaire 18KT Diamon…",
    href: "/products/crown-solitaire-diamond-ring",
    price: 168000,
    priceFormatted: "₹1,68,000",
    comparePrice: 190000,
    comparePriceFormatted: "₹1,90,000",
    image: "/images/products/b2b-samples/crown-solitaire-diamond-ring/crown-solitaire-diamond-ring-v2-1.webp",
    offer: "Free 24KT Gold Coin on ₹50K",
  },
];

function formatInr(val: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(val);
}

export async function JewelryNewArrivals({
  title = "Latest Introductions",
  subtitle,
  className,
}: JewelryNewArrivalsProps) {
  let cards: ReferenceProductCard[] = [];

  try {
    await connectDB();
    // Always fetch the actual live products from DB (newest 5, active)
    const dbProducts = await Product.find({ status: "active" })
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    if (dbProducts.length > 0) {
      cards = dbProducts.map((p: any) => {
        const img =
          p.images?.[0]?.url ||
          (typeof p.images?.[0] === "string" ? p.images[0] : null) ||
          "/images/products/loved-cluster-gold-diamond-ring-v2.jpg";
        return {
          id: String(p._id),
          name: p.name,
          displayName: p.name.length > 28 ? p.name.slice(0, 28) + "…" : p.name,
          href: `/products/${p.slug}`,
          price: p.price,
          priceFormatted: formatInr(p.price),
          comparePrice: p.compareAtPrice || p.comparePrice,
          comparePriceFormatted:
            p.compareAtPrice || p.comparePrice
              ? formatInr(p.compareAtPrice || p.comparePrice)
              : undefined,
          image: img,
          offer: "Free 24KT Gold Coin on ₹50K",
        };
      });
    }
  } catch {
    // silently fall through — cards stays empty, section hides gracefully
  }

  // If no live products exist, render nothing rather than fake hardcoded data
  if (cards.length === 0) return null;

  return (
    <section
      className={cn(
        "relative w-full bg-[#FFF8F2] overflow-hidden select-none",
        className
      )}
    >
      {/* 1. Subtle Botanical Line Art entering from far-left edge */}
      <svg
        viewBox="0 0 160 520"
        className="absolute left-0 top-1/2 -translate-y-1/2 h-[460px] lg:h-[500px] w-auto pointer-events-none text-[#F1E7DE] select-none z-0 hidden sm:block"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {/* Upper branch: points diagonally up and right */}
        <g opacity="0.95">
          <path d="M-15,190 C15,160 40,115 65,45" strokeWidth="1.3" />
          {/* Tip leaf */}
          <path d="M65,45 C72,25 68,15 65,10 C62,15 58,25 65,45 Z" />
          <path d="M65,45 L65,15" strokeWidth="0.7" />
          {/* Leaf pair 1 */}
          <path d="M56,70 C72,58 84,62 88,68 C80,78 68,76 56,70 Z" />
          <path d="M56,70 Q74,66 84,68" strokeWidth="0.7" />
          <path d="M56,70 C42,54 32,58 26,65 C34,74 46,74 56,70 Z" />
          <path d="M56,70 Q38,62 30,65" strokeWidth="0.7" />
          {/* Leaf pair 2 */}
          <path d="M46,105 C66,90 82,94 86,104 C76,114 60,112 46,105 Z" />
          <path d="M46,105 Q68,98 82,104" strokeWidth="0.7" />
          <path d="M46,105 C28,88 16,92 10,102 C20,112 34,112 46,105 Z" />
          <path d="M46,105 Q26,96 14,102" strokeWidth="0.7" />
          {/* Leaf pair 3 */}
          <path d="M34,140 C56,125 76,130 82,142 C68,152 50,150 34,140 Z" />
          <path d="M34,140 Q60,132 76,142" strokeWidth="0.7" />
          <path d="M34,140 C14,124 0,128 -8,138 C2,148 18,148 34,140 Z" />
          <path d="M34,140 Q10,132 -2,138" strokeWidth="0.7" />
          {/* Leaf pair 4 */}
          <path d="M20,175 C42,160 62,166 68,178 C54,188 36,186 20,175 Z" />
          <path d="M20,175 Q46,168 62,178" strokeWidth="0.7" />
          <path d="M20,175 C-2,158 -16,164 -24,174 C-14,184 4,184 20,175 Z" />
          <path d="M20,175 Q-4,166 -18,174" strokeWidth="0.7" />
        </g>

        {/* Lower branch: sweeps diagonally up and right from bottom left */}
        <g opacity="0.95">
          <path d="M-15,480 C20,430 55,360 95,270" strokeWidth="1.3" />
          {/* Tip leaf */}
          <path d="M95,270 C108,245 118,240 125,235 C122,246 112,258 95,270 Z" />
          <path d="M95,270 Q112,248 122,238" strokeWidth="0.7" />
          {/* Leaf pair 1 */}
          <path d="M80,305 C104,285 124,292 132,306 C118,318 96,316 80,305 Z" />
          <path d="M80,305 Q108,296 126,306" strokeWidth="0.7" />
          <path d="M80,305 C62,282 48,286 40,298 C52,310 68,312 80,305 Z" />
          <path d="M80,305 Q58,292 44,298" strokeWidth="0.7" />
          {/* Leaf pair 2 */}
          <path d="M60,350 C88,328 112,336 122,352 C106,366 80,364 60,350 Z" />
          <path d="M60,350 Q92,340 114,352" strokeWidth="0.7" />
          <path d="M60,350 C40,324 24,328 14,342 C28,356 46,358 60,350 Z" />
          <path d="M60,350 Q36,334 18,342" strokeWidth="0.7" />
          {/* Leaf pair 3 */}
          <path d="M38,400 C68,375 94,385 106,402 C88,418 60,416 38,400 Z" />
          <path d="M38,400 Q72,390 98,402" strokeWidth="0.7" />
          <path d="M38,400 C16,374 -2,378 -14,394 C2,408 22,410 38,400 Z" />
          <path d="M38,400 Q12,384 -8,394" strokeWidth="0.7" />
          {/* Leaf pair 4 */}
          <path d="M15,450 C45,425 72,436 84,454 C66,470 38,468 15,450 Z" />
          <path d="M15,450 Q48,440 76,454" strokeWidth="0.7" />
        </g>
      </svg>

      {/* 2. Main Centered Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1285px] xl:max-w-[1440px] 2xl:max-w-[1600px] px-3 sm:px-6 lg:px-6 xl:px-8 pt-5 sm:pt-[35px] xl:pt-[44px] 2xl:pt-[50px] pb-6 sm:pb-[37px] xl:pb-[48px] 2xl:pb-[54px]">
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 sm:gap-6 lg:gap-[24px] xl:gap-[28px] 2xl:gap-[32px]">
          {/* Left Promotional Campaign Banner */}
          <div className="relative w-full max-w-[406px] h-[300px] min-[390px]:h-[320px] sm:h-[340px] lg:w-[406px] lg:h-[534px] xl:max-w-[440px] xl:w-[440px] xl:h-[570px] 2xl:max-w-[480px] 2xl:w-[480px] 2xl:h-[620px] shrink-0 rounded-[16px] sm:rounded-[28px] 2xl:rounded-[32px] overflow-hidden select-none bg-[#F7EFE9] shadow-[0_6px_18px_rgba(120,82,40,0.12)] sm:shadow-none">
            <AppImage
              src="/images/banners/new-arrivals-campaign-banner.jpg"
              alt="New Arrivals - For festive sparkle to everyday essentials"
              fill
              priority
              className="object-cover object-[center_68%] sm:object-bottom"
              sizes="(min-width: 1536px) 480px, (min-width: 1280px) 440px, (min-width: 1024px) 406px, 100vw"
            />

            {/* Overlaid Editorial Typography */}
            <div className="absolute top-6 sm:top-8 lg:top-[42px] xl:top-[48px] 2xl:top-[56px] left-4 sm:left-12 lg:left-[74px] xl:left-[80px] 2xl:left-[90px] right-4 sm:right-6 z-10 text-center sm:text-left">
              <h2
                className="text-[26px] sm:text-[32px] lg:text-[40px] xl:text-[46px] 2xl:text-[50px] font-medium leading-[1.1] text-[#341F14] tracking-normal"
                style={{ fontFamily: '"Playfair Display", "Cormorant Garamond", Georgia, serif' }}
              >
                New Arrivals
              </h2>
              <span className="sm:hidden mx-auto mt-2 block h-px w-10 bg-[#8C6018]/50" aria-hidden="true" />
              <p
                className="text-[14px] sm:text-[22px] lg:text-[27px] xl:text-[32px] 2xl:text-[35px] font-normal italic sm:not-italic leading-[1.35] sm:leading-[1.22] text-[#5A3E2B] sm:text-[#422C1D] mt-2 sm:mt-2.5 xl:mt-[12px] 2xl:mt-[14px] tracking-normal"
                style={{ fontFamily: '"Playfair Display", "Cormorant Garamond", Georgia, serif' }}
              >
                For festive sparkle
                <br />
                to everyday essentials
              </p>
            </div>
          </div>

          {/* Right Product Area */}
          <div className="w-full min-w-0 lg:w-[855px] xl:w-[940px] 2xl:w-[1050px] lg:shrink-0 flex flex-col justify-start">
            {/* Heading & Subtitle */}
            <div className="text-center sm:text-left mb-4 sm:mb-5 lg:mb-[38px] xl:mb-[42px] 2xl:mb-[46px]">
              <h3
                className="text-[19px] sm:text-[22px] xl:text-[25px] 2xl:text-[28px] font-normal text-[#241D1A] leading-tight tracking-[0.01em]"
                style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              >
                {title}
              </h3>
              {subtitle ? (
                <p className="font-sans text-[11px] sm:text-[12px] xl:text-[13.5px] 2xl:text-[15px] text-[#292524] font-normal mt-1 sm:mt-[8px] tracking-normal">
                  {subtitle}
                </p>
              ) : null}
            </div>

            {/* Exactly 5 Product Cards Horizontal Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-[15px] xl:gap-[18px] 2xl:gap-[22px] min-w-0">
              {cards.map((product) => (
                <div key={product.id} className="min-w-0 flex flex-col group text-left">
                  {/* Image Card Box: Pure White background with zero border */}
                  <div className="relative w-full aspect-square rounded-[8px] 2xl:rounded-[10px] bg-white border-0 overflow-hidden flex items-center justify-center p-2 2xl:p-3 shadow-none">
                    <Link
                      href={product.href}
                      className="relative w-full h-full block focus:outline-none"
                    >
                      <AppImage
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-contain transition-transform duration-300 group-hover:scale-105"
                        sizes="(min-width: 1536px) 200px, (min-width: 1280px) 180px, (min-width: 1024px) 160px, 50vw"
                      />
                    </Link>

                    {/* Small Wishlist Heart Icon (upper-right) */}
                    <JewelryWishlistHeart productId={product.id} />
                  </div>

                  {/* Prices: Current & Strikethrough Original on same line */}
                  <div className="mt-2 2xl:mt-3 flex items-baseline leading-none">
                    <span className="font-sans text-[13px] sm:text-[12px] xl:text-[13.5px] 2xl:text-[15px] font-semibold text-black tracking-tight">
                      {product.priceFormatted}
                    </span>
                    {product.comparePriceFormatted ? (
                      <span className="font-sans text-[11px] sm:text-[10.5px] xl:text-[11.5px] 2xl:text-[12.5px] text-[#71717A] line-through ml-1.5 font-normal">
                        {product.comparePriceFormatted}
                      </span>
                    ) : null}
                  </div>

                  {/* Product Title (truncated with ellipsis, single line) */}
                  <Link
                    href={product.href}
                    className="mt-1 2xl:mt-1.5 font-sans text-[11.5px] sm:text-[11px] xl:text-[12px] 2xl:text-[13px] text-[#27272A] font-normal truncate block leading-tight hover:text-black transition-colors"
                    title={product.name}
                  >
                    {product.displayName}
                  </Link>

                  {/* Green Promotional Tag */}
                  <span className="mt-0.5 2xl:mt-1 font-sans text-[10px] sm:text-[10px] xl:text-[11px] 2xl:text-[12px] font-semibold text-[#008A12] leading-none truncate block">
                    {product.offer}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom Thin White Strip: ~8px */}
      <div className="w-full h-[8px] bg-white" aria-hidden="true" />
    </section>
  );
}
