"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  Star,
  CheckCircle2,
  ShoppingBag,
  X,
  Sparkles,
  ArrowRight,
  Share2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AppImage } from "@/components/ui/app-image";

export interface VideoTestimonialItem {
  id: string;
  name: string;
  location: string;
  occasion: string;
  rating: number;
  quote: string;
  fullStory: string;
  duration: string;
  poster: string;
  videoUrl?: string;
  product: {
    name: string;
    specs: string;
    price: string;
    image: string;
    href: string;
  };
}

export const JEWELRY_VIDEO_TESTIMONIALS: VideoTestimonialItem[] = [
  {
    id: "testimonial-bride",
    name: "Priya & Siddharth Malhotra",
    location: "New Delhi",
    occasion: "Bridal Diamond Choker & Jhumkas",
    rating: 5,
    quote:
      "From 3D CAD customization to the final IGI hallmarking, Jewels Ecstasy crafted the wedding jewellery of my dreams. The brilliance under wedding chandeliers was breathtaking.",
    fullStory:
      "Planning a destination wedding in Udaipur came with endless stress, but our jewellery experience with Jewels Ecstasy was an absolute dream. We had two private video consultations with their master gemologist who walked us through 18KT gold purity, VVS-EF natural diamond clarity, and CAD design rendering. When the velvet box arrived with full IGI dossiers and tamper-evident security, I literally gasped. It felt like an heirloom passed down through generations.",
    duration: "0:48",
    poster: "/images/testimonials/testimonial-bride.jpg",
    videoUrl: "",
    product: {
      name: "Aura 18KT Bridal Diamond Choker",
      specs: "18KT Gold • 6.42ct VVS Natural Diamonds • IGI Certified",
      price: "₹2,45,000",
      image: "/images/products/glamorous-cosmos-14kt-diamond-necklace.png",
      href: "/products",
    },
  },
  {
    id: "testimonial-solitaire",
    name: "Aanya & Kabir Sen",
    location: "Mumbai",
    occasion: "Surprise Solitaire Engagement",
    rating: 5,
    quote:
      "The diamond consultation was completely transparent—4Cs explained with zero sales pressure. When I proposed in Paris, she said YES through tears of joy!",
    fullStory:
      "I was terrified of buying a diamond ring online for my proposal in Paris. Most jewellers use marketing jargon that confuses you, but the Jewels Ecstasy concierge set up a high-definition loupe video call to show me three natural solitaire stones side-by-side. The light return on the Hearts & Arrows cut is unbelievable. She hasn't stopped looking at her hand since that evening at the Seine.",
    duration: "0:36",
    poster: "/images/testimonials/testimonial-solitaire.jpg",
    videoUrl: "",
    product: {
      name: "Celeste 1.50ct Diamond Solitaire Ring",
      specs: "18KT White Gold • 1.50ct Hearts & Arrows Cut • BIS & GSI",
      price: "₹1,85,000",
      image: "/images/products/moonlit-shades-9kt-diamond-ring.png",
      href: "/products",
    },
  },
  {
    id: "testimonial-anniversary",
    name: "Meera & Rajesh Singhania",
    location: "Bengaluru",
    occasion: "25th Silver-to-Gold Anniversary",
    rating: 5,
    quote:
      "We upgraded our ancestral gold through their 100% exchange scheme for this royal emerald set. The craftsmanship is pure poetry.",
    fullStory:
      "For our 25th wedding anniversary, my husband wanted to gift me something monumental. We visited their private lounge and utilized their 100% gold exchange valuation on our older ornaments without any deductions. The Zambian emeralds combined with brilliant cut diamonds create a majesty that our two daughters are already playfully arguing over who will inherit!",
    duration: "0:52",
    poster: "/images/testimonials/testimonial-anniversary.jpg",
    videoUrl: "",
    product: {
      name: "Royal Emerald Heritage Layered Set",
      specs: "Handcrafted 18KT Yellow Gold • Natural Zambian Emeralds",
      price: "₹3,95,000",
      image: "/images/products/eternal-shades-14kt-diamond-necklace.png",
      href: "/products",
    },
  },
  {
    id: "testimonial-platinum",
    name: "Tanvi & Rohan Deshmukh",
    location: "Pune",
    occasion: "950 Platinum Love Bands",
    rating: 5,
    quote:
      "Understated luxury for daily wear. Seamless insured doorstep delivery with certificate dossiers in a luxury velvet lockbox.",
    fullStory:
      "We wanted wedding bands that wouldn't tarnish or feel too delicate for our daily hospital shifts as doctors. These 950 Platinum bands with flush-set natural diamonds are comfortable, scratch-resistant, and extraordinarily elegant. The complimentary laser engraving of our wedding date inside the bands was the cherry on top.",
    duration: "0:42",
    poster: "/images/testimonials/testimonial-platinum.jpg",
    videoUrl: "",
    product: {
      name: "Eternal Vows Platinum Bands Pair",
      specs: "950 Pure Platinum • Inset Natural Diamonds • Comfort Fit",
      price: "₹88,000",
      image: "/images/products/loved-diamond-tennis-bracelet.jpg",
      href: "/products",
    },
  },
  {
    id: "testimonial-festive",
    name: "Sunita & Vikram Chawla",
    location: "Kolkata",
    occasion: "Festive Diwali Polki Splendor",
    rating: 5,
    quote:
      "Our family has trusted Jewels Ecstasy for three generations. Their purity testing and transparent gold pricing are peerless.",
    fullStory:
      "During Dhanteras and Diwali, the rush at physical stores can be overwhelming. Buying from Jewels Ecstasy's digital boutique gave us live gold rate transparency, zero hidden making charges, and BIS Hallmark laser inspection video before dispatch. My wife wore this Polki set to our family Diwali party and everyone was mesmerized.",
    duration: "0:40",
    poster: "/images/testimonials/testimonial-festive.jpg",
    videoUrl: "",
    product: {
      name: "Shobha 22KT Handcrafted Polki Necklace",
      specs: "22KT BIS Hallmarked Gold • Uncut Polki Diamonds & Pearls",
      price: "₹1,65,000",
      image: "/images/products/loved-sparkling-teardrop-earrings.jpg",
      href: "/products",
    },
  },
];

export interface JewelryVideoTestimonialsProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export function JewelryVideoTestimonials({
  title = "Moments of Pure Sparkle",
  subtitle = "Listen to our patrons share their unforgettable wedding vows, milestone surprises, and cherished family celebrations with Jewels Ecstasy.",
  className,
}: JewelryVideoTestimonialsProps) {
  const [activeModalItem, setActiveModalItem] = useState<VideoTestimonialItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const progressTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Check scroll bounds
  const checkScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
  };

  const scrollLeftAction = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollBy({ left: -340, behavior: "smooth" });
    setTimeout(checkScroll, 350);
  };

  const scrollRightAction = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollBy({ left: 340, behavior: "smooth" });
    setTimeout(checkScroll, 350);
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

  // Modal progress bar simulation & playback
  useEffect(() => {
    if (activeModalItem && isPlaying) {
      progressTimerRef.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            return 0;
          }
          return prev + 1.25;
        });
      }, 200);
    } else {
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    }
    return () => {
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    };
  }, [activeModalItem, isPlaying]);

  // Keyboard controls for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeModalItem) return;
      if (e.key === "Escape") {
        setActiveModalItem(null);
      } else if (e.key === "ArrowRight") {
        const idx = JEWELRY_VIDEO_TESTIMONIALS.findIndex((item) => item.id === activeModalItem.id);
        const nextIdx = (idx + 1) % JEWELRY_VIDEO_TESTIMONIALS.length;
        setActiveModalItem(JEWELRY_VIDEO_TESTIMONIALS[nextIdx]);
        setProgress(0);
      } else if (e.key === "ArrowLeft") {
        const idx = JEWELRY_VIDEO_TESTIMONIALS.findIndex((item) => item.id === activeModalItem.id);
        const prevIdx = (idx - 1 + JEWELRY_VIDEO_TESTIMONIALS.length) % JEWELRY_VIDEO_TESTIMONIALS.length;
        setActiveModalItem(JEWELRY_VIDEO_TESTIMONIALS[prevIdx]);
        setProgress(0);
      } else if (e.key === " ") {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeModalItem]);

  const openModal = (item: VideoTestimonialItem) => {
    setActiveModalItem(item);
    setIsPlaying(true);
    setProgress(0);
  };

  return (
    <section
      className={cn(
        "relative w-full overflow-hidden select-none bg-[#FAF7F2] py-12 sm:py-16 lg:py-20 xl:py-24 transition-colors",
        className
      )}
      aria-label="Patron Video Testimonials"
    >
      {/* Background Decorative Floral Accents */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-radial from-[#F3E3D0]/50 to-transparent pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-radial from-[#F5E6D3]/40 to-transparent pointer-events-none translate-x-1/3 translate-y-1/3 rounded-full blur-3xl" />

      {/* Main Container */}
      <div className="relative mx-auto w-full max-w-[1400px] xl:max-w-[1540px] 2xl:max-w-[1680px] px-4 sm:px-6 lg:px-8 2xl:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F3E3D0]/70 border border-[#E8D2B9] text-[#8C6018] text-[11px] sm:text-[12px] font-medium tracking-[0.15em] uppercase mb-3.5 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#B8860B]" />
            <span>Stories of Sparkle & Trust</span>
          </div>

          {/* Heading */}
          <h2
            className="text-[24px] sm:text-[28px] md:text-[32px] xl:text-[36px] 2xl:text-[40px] font-normal text-[#241D1A] leading-[1.18] tracking-[0.01em]"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            {title}
          </h2>

          {/* Subtitle */}
          {subtitle && (
            <p className="mt-2.5 sm:mt-3 text-[12.5px] sm:text-[13.5px] xl:text-[14.5px] 2xl:text-[15.5px] text-[#554D47] font-normal leading-[1.6] max-w-[700px] mx-auto">
              {subtitle}
            </p>
          )}

          {/* Trust Highlights Badges */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-[11px] sm:text-[12px] xl:text-[13px] text-[#3D352F]">
            <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-xs px-3 py-1.5 rounded-full border border-[#EDE0CD] shadow-xs">
              <div className="flex text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF37]" />
                ))}
              </div>
              <span className="font-semibold text-black">4.9/5</span>
              <span className="text-[#7A726C]">(18,500+ Patrons)</span>
            </div>

            <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-xs px-3 py-1.5 rounded-full border border-[#EDE0CD] shadow-xs">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#008A12]" />
              <span className="font-medium">100% Certified Diamonds (BIS & IGI)</span>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 bg-white/80 backdrop-blur-xs px-3 py-1.5 rounded-full border border-[#EDE0CD] shadow-xs">
              <span className="inline-block w-2 h-2 rounded-full bg-[#B8860B] animate-pulse" />
              <span className="font-medium">99.8% Recommendation Rate</span>
            </div>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative mt-10 sm:mt-12 xl:mt-14">
          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={scrollLeftAction}
            disabled={!canScrollLeft}
            aria-label="Previous video testimonials"
            className={cn(
              "hidden md:flex absolute -left-4 xl:-left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 xl:w-12 xl:h-12 rounded-full items-center justify-center border border-[#E0D0BC] transition-all duration-200 focus:outline-none cursor-pointer shadow-md",
              canScrollLeft
                ? "bg-white text-[#222222] hover:bg-[#241D1A] hover:text-white hover:border-[#241D1A] scale-100"
                : "bg-white/60 text-[#B8AEA3] cursor-not-allowed opacity-40"
            )}
          >
            <ChevronLeft className="w-5 h-5 stroke-[2]" />
          </button>

          {/* Video Cards Scroll Area */}
          <div
            ref={scrollContainerRef}
            onScroll={checkScroll}
            className="flex items-stretch gap-4 sm:gap-5 xl:gap-6 2xl:gap-7 overflow-x-auto scrollbar-none scroll-smooth pb-3 px-1"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {JEWELRY_VIDEO_TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="group relative w-[270px] sm:w-[290px] xl:w-[315px] 2xl:w-[335px] h-[430px] sm:h-[460px] xl:h-[490px] 2xl:h-[520px] shrink-0 rounded-[20px] xl:rounded-[24px] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_32px_rgba(36,29,26,0.16)] transition-all duration-400 ease-out border border-[#EFE5D8] flex flex-col justify-between cursor-pointer"
                onClick={() => openModal(item)}
              >
                {/* Background Image Poster */}
                <div className="absolute inset-0 z-0">
                  <AppImage
                    src={item.poster}
                    alt={`${item.name} - ${item.occasion}`}
                    fill
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                    sizes="(min-width: 1536px) 335px, (min-width: 1280px) 315px, 290px"
                  />
                  {/* Subtle Dark Gradient Overlay for readability */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-black/30 group-hover:from-black/90 group-hover:via-black/40 transition-colors duration-300" />
                </div>

                {/* Top Card Bar: Verified Badge & Duration */}
                <div className="relative z-10 flex items-center justify-between p-4 xl:p-4.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white text-[10.5px] xl:text-[11px] font-medium tracking-wide">
                    <CheckCircle2 className="w-3 h-3 text-[#22C55E]" />
                    <span>Verified Patron</span>
                  </span>

                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/40 backdrop-blur-md text-white/90 text-[10px] xl:text-[10.5px] font-mono">
                    <Play className="w-2.5 h-2.5 fill-white" />
                    <span>{item.duration}</span>
                  </span>
                </div>

                {/* Floating Centered Play Button */}
                <div className="relative z-10 flex items-center justify-center my-auto">
                  <div className="relative flex items-center justify-center">
                    {/* Pulsing ring on hover */}
                    <div className="absolute inset-0 rounded-full bg-[#D4AF37]/40 scale-125 opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity duration-300" />

                    <div className="w-14 h-14 xl:w-16 xl:h-16 rounded-full bg-white/85 backdrop-blur-md border border-white/60 flex items-center justify-center text-[#241D1A] group-hover:bg-[#B8860B] group-hover:text-white group-hover:scale-110 transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.25)]">
                      <Play className="w-5 h-5 xl:w-6 xl:h-6 fill-current translate-x-0.5" />
                    </div>
                  </div>
                </div>

                {/* Bottom Card Information */}
                <div className="relative z-10 p-4 xl:p-5 flex flex-col justify-end text-white">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 mb-1.5">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#FFD700] text-[#FFD700]" />
                    ))}
                  </div>

                  {/* Customer Quote Snippet */}
                  <p className="text-[12px] xl:text-[13px] leading-[1.4] text-white/90 font-light line-clamp-2 italic mb-2.5">
                    &ldquo;{item.quote}&rdquo;
                  </p>

                  {/* Customer Name & Occasion */}
                  <div className="flex flex-col border-t border-white/15 pt-2">
                    <span className="font-serif text-[14px] xl:text-[15px] font-medium tracking-wide text-white leading-tight">
                      {item.name}
                    </span>
                    <span className="text-[11px] xl:text-[11.5px] text-[#E8D2B9] font-normal leading-tight mt-0.5">
                      {item.location} • {item.occasion}
                    </span>
                  </div>

                  {/* Shoppable Product Pill */}
                  <div
                    className="mt-3 flex items-center justify-between gap-2 px-3 py-1.5 rounded-[10px] bg-white/15 backdrop-blur-md border border-white/25 hover:bg-white/25 transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      openModal(item);
                    }}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <ShoppingBag className="w-3.5 h-3.5 text-[#F3E3D0] shrink-0" />
                      <span className="text-[11px] xl:text-[11.5px] font-medium text-white truncate">
                        {item.product.name}
                      </span>
                    </div>
                    <span className="text-[11px] xl:text-[11.5px] font-semibold text-[#FFD700] shrink-0">
                      {item.product.price}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={scrollRightAction}
            disabled={!canScrollRight}
            aria-label="Next video testimonials"
            className={cn(
              "hidden md:flex absolute -right-4 xl:-right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 xl:w-12 xl:h-12 rounded-full items-center justify-center border border-[#E0D0BC] transition-all duration-200 focus:outline-none cursor-pointer shadow-md",
              canScrollRight
                ? "bg-white text-[#222222] hover:bg-[#241D1A] hover:text-white hover:border-[#241D1A] scale-100"
                : "bg-white/60 text-[#B8AEA3] cursor-not-allowed opacity-40"
            )}
          >
            <ChevronRight className="w-5 h-5 stroke-[2]" />
          </button>
        </div>
      </div>

      {/* Luxury Interactive Video Story Modal */}
      {activeModalItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 lg:p-6 animate-in fade-in duration-200"
          onClick={() => setActiveModalItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${activeModalItem.name} video story`}
        >
          {/* Modal Card Shell */}
          <div
            className="relative w-full max-w-4xl bg-[#1C1815] rounded-[24px] overflow-hidden border border-[#443831] shadow-[0_24px_64px_rgba(0,0,0,0.6)] flex flex-col lg:flex-row max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Close Button (Mobile & Desktop) */}
            <button
              type="button"
              onClick={() => setActiveModalItem(null)}
              aria-label="Close testimonial"
              className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-black transition-all flex items-center justify-center cursor-pointer shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left: Vertical Video Screen Area */}
            <div className="relative w-full lg:w-[48%] h-[360px] sm:h-[460px] lg:h-[620px] bg-black overflow-hidden flex items-center justify-center">
              {/* Poster / Video Display */}
              <AppImage
                src={activeModalItem.poster}
                alt={activeModalItem.name}
                fill
                className={cn(
                  "object-cover object-center transition-transform duration-1000",
                  isPlaying ? "scale-103" : "scale-100"
                )}
                priority
              />

              {/* Gradient Vignette for Video Controls */}
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />

              {/* Animated Reel Audio Waveform Indicator */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white text-[11px]">
                <div className="flex items-center gap-0.5 h-3">
                  <span
                    className={cn(
                      "w-0.5 bg-[#FFD700] rounded-full transition-all duration-300",
                      isPlaying ? "h-3 animate-bounce" : "h-1"
                    )}
                  />
                  <span
                    className={cn(
                      "w-0.5 bg-[#FFD700] rounded-full transition-all duration-300 delay-75",
                      isPlaying ? "h-2 animate-bounce" : "h-1"
                    )}
                  />
                  <span
                    className={cn(
                      "w-0.5 bg-[#FFD700] rounded-full transition-all duration-300 delay-150",
                      isPlaying ? "h-3.5 animate-bounce" : "h-1"
                    )}
                  />
                </div>
                <span>{isPlaying ? "Playing Reel" : "Paused"}</span>
              </div>

              {/* Center Play / Pause Click Overlay */}
              <div
                className="absolute inset-0 z-10 flex items-center justify-center cursor-pointer"
                onClick={() => setIsPlaying((prev) => !prev)}
              >
                {!isPlaying && (
                  <div className="w-16 h-16 rounded-full bg-black/60 backdrop-blur-md border border-white/30 flex items-center justify-center text-white scale-100 hover:scale-110 transition-transform shadow-2xl">
                    <Play className="w-7 h-7 fill-white translate-x-0.5" />
                  </div>
                )}
              </div>

              {/* Bottom Video Progress Bar & Sound Controls */}
              <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-col gap-2">
                {/* Progress Bar */}
                <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-linear-to-r from-[#D4AF37] to-[#FFD700] transition-all duration-200"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-white text-[11px]">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((prev) => !prev)}
                      className="hover:text-[#FFD700] transition-colors focus:outline-none"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsMuted((prev) => !prev)}
                      className="hover:text-[#FFD700] transition-colors focus:outline-none"
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                  </div>

                  <span className="font-mono text-white/80">
                    {Math.floor((progress / 100) * 45)}s / {activeModalItem.duration}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Detailed Story & Tagged Product Showcase */}
            <div className="w-full lg:w-[52%] p-5 sm:p-7 xl:p-8 flex flex-col justify-between overflow-y-auto text-left">
              <div>
                {/* Patron Profile Header */}
                <div className="flex items-center gap-3.5 pb-4 border-b border-[#3D332C]">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#B8860B] shrink-0">
                    <AppImage
                      src={activeModalItem.poster}
                      alt={activeModalItem.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif text-[17px] sm:text-[19px] font-medium text-white leading-tight">
                        {activeModalItem.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-[10px] text-[#22C55E] bg-[#22C55E]/10 px-2 py-0.5 rounded-full border border-[#22C55E]/20">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Verified Buyer</span>
                      </span>
                    </div>

                    <p className="text-[12px] text-[#C4B5A5] mt-0.5">
                      {activeModalItem.location} • {activeModalItem.occasion}
                    </p>
                  </div>
                </div>

                {/* Star Rating & Full Story */}
                <div className="mt-4">
                  <div className="flex items-center gap-1.5 mb-2">
                    <div className="flex">
                      {[...Array(activeModalItem.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#FFD700] text-[#FFD700]" />
                      ))}
                    </div>
                    <span className="text-white text-[12px] font-semibold">5.0 / 5.0</span>
                  </div>

                  <p
                    className="text-[14.5px] sm:text-[15.5px] text-[#EADBCC] font-serif leading-[1.65] italic tracking-wide"
                  >
                    &ldquo;{activeModalItem.fullStory}&rdquo;
                  </p>
                </div>

                {/* Featured Jewellery Product Box */}
                <div className="mt-5 p-3.5 sm:p-4 rounded-[14px] bg-[#25201B] border border-[#483B32] shadow-inner">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#B8860B] font-semibold mb-2">
                    <span>Featured Jewellery in this Story</span>
                    <span>100% Certified</span>
                  </div>

                  <div className="flex items-center gap-3.5">
                    {/* Product Image */}
                    <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-[10px] bg-[#171310] overflow-hidden shrink-0 border border-white/10 p-1 flex items-center justify-center">
                      <AppImage
                        src={activeModalItem.product.image}
                        alt={activeModalItem.product.name}
                        fill
                        className="object-contain p-1"
                      />
                    </div>

                    {/* Product Meta */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[13px] sm:text-[14px] font-medium text-white truncate">
                        {activeModalItem.product.name}
                      </h4>
                      <p className="text-[11px] text-[#9E9084] truncate mt-0.5">
                        {activeModalItem.product.specs}
                      </p>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-[14px] sm:text-[15px] font-bold text-[#FFD700]">
                          {activeModalItem.product.price}
                        </span>
                        <span className="text-[10px] text-[#22C55E]">Free Insured Shipping</span>
                      </div>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Link
                    href={activeModalItem.product.href}
                    onClick={() => setActiveModalItem(null)}
                    className="mt-3.5 w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-[10px] bg-linear-to-r from-[#B8860B] via-[#C99818] to-[#D4AF37] text-black font-semibold text-[13px] hover:brightness-110 transition-all shadow-md"
                  >
                    <span>View This Piece</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Watch Other Stories Thumbnail Strip */}
              <div className="mt-6 pt-4 border-t border-[#3D332C]">
                <span className="block text-[11px] uppercase tracking-wider text-[#A89A8E] font-medium mb-2.5">
                  Watch More Patron Stories ({JEWELRY_VIDEO_TESTIMONIALS.length})
                </span>

                <div className="flex items-center gap-2.5 overflow-x-auto scrollbar-none pb-1">
                  {JEWELRY_VIDEO_TESTIMONIALS.map((other) => {
                    const isSelected = other.id === activeModalItem.id;
                    return (
                      <button
                        key={other.id}
                        type="button"
                        onClick={() => {
                          setActiveModalItem(other);
                          setProgress(0);
                        }}
                        className={cn(
                          "relative w-13 h-17 rounded-[10px] overflow-hidden shrink-0 border-2 transition-all cursor-pointer",
                          isSelected
                            ? "border-[#FFD700] scale-105 shadow-md"
                            : "border-transparent opacity-60 hover:opacity-100"
                        )}
                        aria-label={`Switch to story: ${other.name}`}
                      >
                        <AppImage
                          src={other.poster}
                          alt={other.name}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                          <Play className="w-3.5 h-3.5 fill-white text-white" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
