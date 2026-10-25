"use client";

import { useState } from "react";
import { Star, CheckCircle2, ThumbsUp, X } from "lucide-react";
import { toast } from "@/components/ui/toast-notification";
import { cn } from "@/lib/utils";

export interface ReviewItem {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  verified: boolean;
  purchaseDetails: string;
  title: string;
  comment: string;
  helpfulCount: number;
  hasLiked?: boolean;
}

const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    name: "Pooja Singhania",
    location: "New Delhi",
    rating: 5,
    date: "18 Sep 2026",
    verified: true,
    purchaseDetails: "Size: 2.5 • 14KT Yellow Gold",
    title: "Pictures don't do justice to the diamond fire! Absolutely breathtaking",
    comment:
      "I spent weeks debating whether to buy such an expensive diamond bangle online versus visiting a physical showroom in South Extension. The video concierge arranged by Jewels Ecstasy gave me complete confidence. When the courier delivered the navy velvet presentation box, my breath was taken away. The SI-IJ diamonds have incredible dispersion and catch the light from across the room. The inner rim has the crisp BIS HUID hallmark laser-engraved alongside the gross weight of 23.08g. The safety clasp clicks shut very securely.",
    helpfulCount: 38,
  },
  {
    id: "rev-2",
    name: "Meera Swaminathan",
    location: "Chennai",
    rating: 5,
    date: "29 Aug 2026",
    verified: true,
    purchaseDetails: "Size: 2.4 • 14KT Yellow Gold",
    title: "Flawless craftsmanship and doesn't snag on silk sarees",
    comment:
      "Wore this for three consecutive wedding functions last week in Chennai. My biggest concern with intricate pavé diamond bangles is always whether the prongs catch on delicate Kanchipuram silk threads—happy to report the setting is mirror-smooth! It has a reassuring, solid weight on the wrist yet feels ergonomic enough for all-day celebrations. SGL certificate card was included in the document folder with complete 4C parameters.",
    helpfulCount: 27,
  },
  {
    id: "rev-3",
    name: "Sunita K. Patel",
    location: "Ahmedabad",
    rating: 5,
    date: "14 Jul 2026",
    verified: true,
    purchaseDetails: "Size: 2.5 • 14KT Yellow Gold",
    title: "Verified at my family jeweler in Manek Chowk—100% genuine and accurate specs",
    comment:
      "Took this straight to our traditional family jeweler in Manek Chowk for testing on their gold spectrometer and gem tester. Purity was 59.1% (exceeding 14KT benchmark) and diamond clarity was right on spec. They estimated a showroom retail price nearly 20% higher than what I paid here. The 24KT free gold coin was also delivered in a tamper-proof blister pack. You have earned a lifetime customer.",
    helpfulCount: 24,
  },
  {
    id: "rev-4",
    name: "Rohini Deshmukh",
    location: "Pune",
    rating: 5,
    date: "02 Jun 2026",
    verified: true,
    purchaseDetails: "Size: 2.6 • 14KT Yellow Gold",
    title: "Exceptional everyday luxury—subtle yet statement",
    comment:
      "The filigree openwork between the double diamond rows makes it lightweight to look at while being structurally very rigid. I wear it solo to client meetings and stack it with a tennis bracelet for evening dinners. Customer support was very proactive when I requested dispatch before my anniversary weekend.",
    helpfulCount: 19,
  },
  {
    id: "rev-5",
    name: "Vikramaditya Roy",
    location: "Kolkata",
    rating: 5,
    date: "19 May 2026",
    verified: true,
    purchaseDetails: "Size: 2.4 • 14KT Yellow Gold",
    title: "An unforgettable anniversary gift for my wife",
    comment:
      "Ordered this for our 15th wedding anniversary. The Jewels Ecstasy concierge kept me updated throughout transit with discreet unbranded outer security packaging. The look on my wife's face when she opened it was priceless. Fits her wrist like it was custom tailored. Worth every rupee.",
    helpfulCount: 15,
  },
];

export function LuxuryJewelryReviews({
  productName = "Refined Casual Yellow Diamond Bangle",
  rating = 4.9,
  reviewCount = 148,
}: {
  productName?: string;
  rating?: number;
  reviewCount?: number;
}) {
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [activeFilter, setActiveFilter] = useState<"all" | "5" | "4">("all");
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);

  // Form state
  const [formRating, setFormRating] = useState(5);
  const [formName, setFormName] = useState("");
  const [formCity, setFormCity] = useState("");
  const [formSize, setFormSize] = useState("2.5");
  const [formMetal, setFormMetal] = useState("14KT Yellow Gold");
  const [formTitle, setFormTitle] = useState("");
  const [formComment, setFormComment] = useState("");

  const handleHelpfulClick = (id: string) => {
    setReviews((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const nextLiked = !r.hasLiked;
          return {
            ...r,
            helpfulCount: nextLiked ? r.helpfulCount + 1 : r.helpfulCount - 1,
            hasLiked: nextLiked,
          };
        }
        return r;
      })
    );
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formComment.trim()) {
      toast.error("Please fill in your name and review feedback");
      return;
    }

    const newRev: ReviewItem = {
      id: `rev-${Date.now()}`,
      name: formName.trim(),
      location: formCity.trim() || "India",
      rating: formRating,
      date: "Just now",
      verified: true,
      purchaseDetails: `Size: ${formSize} • ${formMetal}`,
      title: formTitle.trim() || "Exquisite Craftsmanship & Brilliance",
      comment: formComment.trim(),
      helpfulCount: 1,
      hasLiked: true,
    };

    setReviews([newRev, ...reviews]);
    setIsWriteModalOpen(false);
    setFormName("");
    setFormCity("");
    setFormTitle("");
    setFormComment("");
    toast.success("Thank you! Your verified review has been published.");
  };

  const filteredReviews = reviews.filter((r) => {
    if (activeFilter === "5") return r.rating === 5;
    if (activeFilter === "4") return r.rating === 4;
    return true;
  });

  return (
    <section id="reviews" className="w-full bg-[#FAF9F5]/60 border-t border-neutral-200/80 py-12 lg:py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-neutral-900 tracking-tight">
            Customer Ratings &amp; Reviews
          </h2>
        </div>

        {/* Rating Summary Card */}
        <div className="bg-white rounded-2xl border border-neutral-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)] p-6 sm:p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left Score Block (4 cols) */}
            <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left border-b md:border-b-0 md:border-r border-neutral-200 pb-6 md:pb-0 md:pr-6">
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-5xl sm:text-6xl font-bold text-neutral-900 tracking-tight">
                  {rating.toFixed(1)}
                </span>
                <span className="text-neutral-600 text-sm font-medium">/ 5.0</span>
              </div>

              {/* 5 Stars */}
              <div className="flex items-center gap-1 my-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-[#B38728] text-[#B38728]"
                  />
                ))}
              </div>

              <p className="text-xs font-semibold text-neutral-800">
                Based on {reviewCount} Verified Buyer Ratings
              </p>
            </div>

            {/* Middle Rating Bars (5 cols) */}
            <div className="md:col-span-5 space-y-2 text-xs">
              {[
                { stars: 5, pct: 91 },
                { stars: 4, pct: 7 },
                { stars: 3, pct: 2 },
                { stars: 2, pct: 0 },
                { stars: 1, pct: 0 },
              ].map((bar) => (
                <div key={bar.stars} className="flex items-center gap-2.5">
                  <span className="w-12 text-neutral-600 font-medium text-right flex items-center justify-end gap-1">
                    <span>{bar.stars}</span>
                    <Star className="w-3 h-3 fill-[#B38728] text-[#B38728]" />
                  </span>
                  <div className="flex-1 h-2 bg-neutral-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#B38728] rounded-full transition-all duration-500"
                      style={{ width: `${bar.pct}%` }}
                    />
                  </div>
                  <span className="w-8 text-[11px] text-neutral-600 font-mono text-right">
                    {bar.pct}%
                  </span>
                </div>
              ))}
            </div>

            {/* Right Action Block (3 cols) */}
            <div className="md:col-span-3 flex flex-col items-center md:items-end justify-center border-t md:border-t-0 md:border-l border-neutral-200 pt-6 md:pt-0 md:pl-6 text-center md:text-right">
              <button
                type="button"
                onClick={() => setIsWriteModalOpen(true)}
                className="w-full sm:w-auto bg-black hover:bg-neutral-800 text-white text-xs font-bold tracking-wider uppercase px-6 py-3 rounded-md shadow-sm transition-all cursor-pointer"
              >
                Write a Review
              </button>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-neutral-200/80">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "all", label: `All Reviews (${reviews.length})` },
              { id: "5", label: "5 Stars (5)" },
              { id: "4", label: "4 Stars (0)" },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFilter(f.id as never)}
                className={cn(
                  "text-xs font-semibold px-4 py-2 rounded-full border transition-all cursor-pointer",
                  activeFilter === f.id
                    ? "bg-[#1B1B1B] text-white border-transparent shadow-2xs"
                    : "bg-white text-neutral-700 border-neutral-200/90 hover:bg-neutral-50"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>

          <span className="text-xs text-neutral-600">
            Showing {filteredReviews.length} verified reviews
          </span>
        </div>

        {/* Review Cards List */}
        <div className="space-y-4">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-xl border border-neutral-200/90 p-5 sm:p-6 shadow-2xs hover:shadow-xs transition-shadow"
            >
              {/* Top row: Avatar + Name + Rating + Date */}
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F5EEDC] text-[#8C6514] font-serif font-bold text-sm flex items-center justify-center border border-[#8C6514]/20 shadow-2xs">
                    {rev.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-neutral-900">{rev.name}</h4>
                      {rev.verified && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-full">
                          <CheckCircle2 className="w-2.5 h-2.5 text-emerald-700" />
                          Verified Buyer
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-neutral-600">
                      {rev.location} • {rev.purchaseDetails}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "w-3.5 h-3.5",
                          i < rev.rating
                            ? "fill-[#B38728] text-[#B38728]"
                            : "fill-neutral-200 text-neutral-200"
                        )}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-neutral-600">{rev.date}</span>
                </div>
              </div>

              {/* Title & Comment */}
              <h5 className="font-serif text-sm sm:text-base font-bold text-neutral-900 mb-1.5">
                {rev.title}
              </h5>
              <p className="text-xs sm:text-[13px] text-neutral-700 leading-relaxed">
                {rev.comment}
              </p>

              {/* Helpful footer */}
              <div className="flex items-center justify-end mt-4 pt-3 border-t border-neutral-100 text-xs">
                <button
                  type="button"
                  onClick={() => handleHelpfulClick(rev.id)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer",
                    rev.hasLiked
                      ? "bg-amber-50 text-[#8C6514] border border-[#8C6514]/30"
                      : "text-neutral-700 hover:bg-neutral-100"
                  )}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>Helpful ({rev.helpfulCount})</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Write a Review Modal */}
      {isWriteModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setIsWriteModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-neutral-100 text-neutral-500 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-5">
              <h3 className="font-serif text-xl font-bold text-neutral-900">
                Write a Review
              </h3>
              <p className="text-xs text-neutral-600 mt-1">
                Share your experience for {productName}.
              </p>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-4 text-xs">
              {/* Star Rating Picker */}
              <div>
                <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                  Overall Rating *
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((starVal) => (
                    <button
                      key={starVal}
                      type="button"
                      onClick={() => setFormRating(starVal)}
                      className="p-1 hover:scale-115 transition-transform cursor-pointer"
                    >
                      <Star
                        className={cn(
                          "w-6 h-6",
                          starVal <= formRating
                            ? "fill-[#B38728] text-[#B38728]"
                            : "fill-neutral-200 text-neutral-200"
                        )}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-bold text-neutral-800 ml-2">
                    {formRating} Star{formRating > 1 ? "s" : ""}
                  </span>
                </div>
              </div>

              {/* Name & City */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-neutral-800 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Shalini Verma"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full h-10 px-3 border border-neutral-300 rounded-lg text-xs focus:outline-none focus:border-neutral-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-800 mb-1">
                    City / State *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mumbai, Maharashtra"
                    value={formCity}
                    onChange={(e) => setFormCity(e.target.value)}
                    className="w-full h-10 px-3 border border-neutral-300 rounded-lg text-xs focus:outline-none focus:border-neutral-900"
                  />
                </div>
              </div>

              {/* Size & Metal selection */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-neutral-800 mb-1">
                    Size Purchased
                  </label>
                  <select
                    value={formSize}
                    onChange={(e) => setFormSize(e.target.value)}
                    className="w-full h-10 px-2.5 border border-neutral-300 rounded-lg text-xs focus:outline-none focus:border-neutral-900 bg-white"
                  >
                    <option value="2.2">Size 2.2</option>
                    <option value="2.4">Size 2.4</option>
                    <option value="2.5">Size 2.5</option>
                    <option value="2.6">Size 2.6</option>
                    <option value="2.8">Size 2.8</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-800 mb-1">
                    Metal Purity
                  </label>
                  <select
                    value={formMetal}
                    onChange={(e) => setFormMetal(e.target.value)}
                    className="w-full h-10 px-2.5 border border-neutral-300 rounded-lg text-xs focus:outline-none focus:border-neutral-900 bg-white"
                  >
                    <option value="14KT Yellow Gold">14KT Yellow Gold</option>
                    <option value="18KT Yellow Gold">18KT Yellow Gold</option>
                    <option value="14KT Rose Gold">14KT Rose Gold</option>
                    <option value="18KT Rose Gold">18KT Rose Gold</option>
                    <option value="18KT White Gold">18KT White Gold</option>
                  </select>
                </div>
              </div>

              {/* Review Headline */}
              <div>
                <label className="block text-xs font-bold text-neutral-800 mb-1">
                  Review Headline
                </label>
                <input
                  type="text"
                  placeholder="e.g. Stunning brilliance, perfect everyday luxury"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="w-full h-10 px-3 border border-neutral-300 rounded-lg text-xs focus:outline-none focus:border-neutral-900"
                />
              </div>

              {/* Review Comment */}
              <div>
                <label className="block text-xs font-bold text-neutral-800 mb-1">
                  Detailed Experience *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your experience with the craftsmanship, diamond brilliance, fit, and delivery..."
                  value={formComment}
                  onChange={(e) => setFormComment(e.target.value)}
                  className="w-full p-3 border border-neutral-300 rounded-lg text-xs focus:outline-none focus:border-neutral-900"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-black hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-lg shadow-sm transition-all cursor-pointer"
                >
                  Publish Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
