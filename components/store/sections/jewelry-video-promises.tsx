import { cn } from "@/lib/utils";
import { AppImage } from "@/components/ui/app-image";

export interface JewelryVideoPromisesProps {
  heading?: string;
  introText?: string;
  videoUrl?: string;
  videoPoster?: string;
  promisesHeading?: string;
  className?: string;
}

export const ORRA_PROMISE_ITEMS = [
  {
    id: "money-back",
    label: "7 Days Money Back*",
    iconSrc: "/images/benefit-circle-1.png",
  },
  {
    id: "certified",
    label: "Certified Jewellery",
    iconSrc: "/images/benefit-circle-2.png",
  },
  {
    id: "natural-diamonds",
    label: "100% Natural Diamonds",
    iconSrc: "/images/benefit-circle-3.png",
  },
  {
    id: "bis-hallmarked",
    label: "BIS Hallmarked",
    iconSrc: "/images/benefit-circle-4.png",
  },
  {
    id: "lifetime-exchange",
    label: "Lifetime Exchange & Buyback*",
    iconSrc: "/images/benefit-circle-5.png",
  },
  {
    id: "free-shipping",
    label: "Free Shipping",
    iconSrc: "/images/benefit-circle-6.png",
  },
] as const;

export function JewelryVideoPromises({
  heading = "A Legacy of Natural Diamonds",
  introText = "ORRA celebrates the timeless beauty of natural diamonds through exquisite jewellery crafted with precision and passion. Rooted in a rich heritage of diamond expertise, every ORRA creation reflects exceptional craftsmanship, refined design, and enduring elegance — made to illuminate every occasion and every story.",
  videoUrl,
  videoPoster = "/images/craftsmanship-video-poster.jpg",
  promisesHeading = "ORRA Promises – Excellence You Can Trust",
  className,
}: JewelryVideoPromisesProps) {
  return (
    <section
      className={cn(
        "w-full bg-[#FFFCF2] text-[#1B1B1B] pt-8 pb-10 sm:pt-10 sm:pb-12 md:pt-11 md:pb-14 xl:pt-14 xl:pb-18 2xl:pt-16 2xl:pb-20 transition-colors select-none",
        className
      )}
      style={{ backgroundColor: "#FFFCF2" }}
    >
      <div className="mx-auto w-full max-w-[860px] lg:max-w-[960px] xl:max-w-[1100px] 2xl:max-w-[1260px] px-4 sm:px-6 2xl:px-8">
        {/* Top Header & Intro Description */}
        <div className="text-center">
          <h2 className="font-serif text-[18px] sm:text-[21px] md:text-[23px] xl:text-[26px] 2xl:text-[29px] font-normal tracking-[0.015em] text-[#1B1B1B] leading-tight">
            {heading}
          </h2>
          <p className="mx-auto mt-2 sm:mt-2.5 max-w-[800px] xl:max-w-[950px] 2xl:max-w-[1080px] text-center text-[10.5px] sm:text-[11.5px] md:text-[12px] xl:text-[13.5px] 2xl:text-[15px] font-normal leading-[1.65] text-[#454544] tracking-normal">
            {introText}
          </p>
        </div>

        {/* Large Jewellery Craftsmanship Video Container */}
        <div className="mt-5 sm:mt-6 md:mt-7 xl:mt-8 2xl:mt-9 w-full aspect-[16/9] bg-black rounded-[4px] overflow-hidden relative shadow-[0_2px_12px_rgba(0,0,0,0.08)]">
          {videoUrl ? (
            <video
              src={videoUrl}
              poster={videoPoster}
              controls
              playsInline
              preload="metadata"
              className="w-full h-full object-contain bg-black"
            />
          ) : (
            <div className="relative w-full h-full bg-black">
              <AppImage
                src={videoPoster}
                alt="ORRA Craftsmanship - A Legacy of Natural Diamonds"
                fill
                priority
                className="object-contain"
                sizes="(min-width: 1536px) 1260px, (min-width: 1280px) 1100px, (min-width: 1024px) 960px, 100vw"
              />
            </div>
          )}
        </div>

        {/* ORRA Promises & Trust Benefits Sub-Section */}
        <div className="mt-7 sm:mt-8 md:mt-9 xl:mt-11 2xl:mt-13 text-center">
          <h3 className="font-serif text-[15px] sm:text-[17px] md:text-[18px] xl:text-[21px] 2xl:text-[24px] font-normal tracking-[0.015em] text-[#1B1B1B] leading-tight">
            {promisesHeading}
          </h3>

          {/* Six Evenly Spaced Benefit Items */}
          <div className="mt-5 sm:mt-6 xl:mt-7 2xl:mt-8 w-full max-w-[760px] lg:max-w-[860px] xl:max-w-[1000px] 2xl:max-w-[1140px] mx-auto grid grid-cols-2 sm:grid-cols-3 md:flex md:items-start md:justify-between gap-5 sm:gap-4 md:gap-3 xl:gap-4 px-1">
            {ORRA_PROMISE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center text-center group cursor-default"
              >
                {/* Thin Gold Circular Outline Icon */}
                <div className="relative flex items-center justify-center w-[54px] h-[54px] sm:w-[58px] sm:h-[58px] md:w-[62px] md:h-[62px] xl:w-[72px] xl:h-[72px] 2xl:w-[80px] 2xl:h-[80px] transition-transform duration-300 ease-out group-hover:scale-105">
                  <AppImage
                    src={item.iconSrc}
                    alt={item.label}
                    width={160}
                    height={160}
                    className="w-full h-full object-contain pointer-events-none drop-shadow-none"
                  />
                </div>

                {/* Centred Label beneath Icon */}
                <span className="mt-2 xl:mt-2.5 text-[10px] sm:text-[10.5px] md:text-[11px] xl:text-[12.5px] 2xl:text-[13.5px] font-normal text-[#241D1A] leading-[1.25] text-center max-w-[95px] sm:max-w-[105px] xl:max-w-[125px] 2xl:max-w-[140px]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
