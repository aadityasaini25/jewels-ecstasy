import { cn } from "@/lib/utils";

interface JewelryServiceBenefitsProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

/** Delicate decorative lotus flower motif matching reference */
function LotusFlowerMotif() {
  return (
    <div className="flex items-center justify-center gap-3 sm:gap-4 mb-2.5 sm:mb-3 select-none">
      <div className="h-px w-10 sm:w-16 bg-[#DECBB6]" />
      <svg
        viewBox="0 0 32 24"
        className="w-5 h-4 sm:w-6 sm:h-5 text-[#B8966C] shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {/* Center petal */}
        <path d="M16 2 C13 7 13 14 16 19 C19 14 19 7 16 2 Z" />
        {/* Left petal */}
        <path d="M16 19 C12 17 8 13 6 8 C9 8 13 11 16 19 Z" />
        {/* Right petal */}
        <path d="M16 19 C20 17 24 13 26 8 C23 8 19 11 16 19 Z" />
        {/* Base small curve */}
        <path d="M11 21 C13 22 19 22 21 21" />
      </svg>
      <div className="h-px w-10 sm:w-16 bg-[#DECBB6]" />
    </div>
  );
}

/** Official Bureau of Indian Standards Hallmark Badge */
function BisHallmarkLogo() {
  return (
    <div className="flex items-center justify-center select-none min-w-0">
      <svg
        viewBox="0 0 64 54"
        className="h-6 sm:h-10 md:h-11 w-auto text-[#1F1915] shrink-0"
        fill="none"
        stroke="currentColor"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {/* Outer triangle */}
        <polygon points="32,4 60,48 4,48" strokeWidth="4.2" />
        {/* Inner triangle */}
        <polygon points="32,18 48,43 16,43" strokeWidth="2.8" />
        {/* Center circular core */}
        <circle cx="32" cy="32" r="2.8" fill="currentColor" stroke="none" />
        {/* Base line */}
        <line x1="8" y1="52" x2="56" y2="52" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      {/* Delicate vertical divider line */}
      <div className="h-5 sm:h-8 w-px bg-[#E8E1D7] mx-1 sm:mx-3 md:mx-4 shrink-0" />
      <div className="flex flex-col text-left min-w-0">
        <span className="text-[11px] sm:text-[17px] md:text-[18px] font-bold text-[#1F1915] leading-none tracking-tight font-serif">
          BIS
        </span>
        <span className="text-[8px] sm:text-[13px] md:text-[14px] font-medium text-[#2E241E] leading-tight mt-0.5 sm:mt-1 font-serif">
          Hallmark
        </span>
      </div>
    </div>
  );
}

/** International Gemological Institute Badge */
function IgiLogo() {
  return (
    <div className="flex items-center justify-center select-none min-w-0">
      <svg
        viewBox="0 0 64 50"
        className="h-6 sm:h-10 md:h-11 w-auto text-[#1F1915] shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {/* Table & crown */}
        <polygon points="14,14 50,14 62,26 2,26" />
        <line x1="22" y1="14" x2="18" y2="26" />
        <line x1="32" y1="14" x2="32" y2="26" />
        <line x1="42" y1="14" x2="46" y2="26" />
        {/* Pavilion */}
        <polygon points="2,26 62,26 32,47" />
        <line x1="18" y1="26" x2="32" y2="47" />
        <line x1="32" y1="26" x2="32" y2="47" />
        <line x1="46" y1="26" x2="32" y2="47" />
        {/* 'G' facet hallmark inside crown */}
        <text
          x="32"
          y="22"
          textAnchor="middle"
          fontSize="8"
          fontWeight="bold"
          fill="currentColor"
          stroke="none"
          fontFamily="serif"
        >
          G
        </text>
      </svg>
      {/* Delicate vertical divider line */}
      <div className="h-5 sm:h-8 w-px bg-[#E8E1D7] mx-1 sm:mx-3 md:mx-4 shrink-0" />
      <div className="flex flex-col text-left min-w-0">
        <span className="text-[6.5px] sm:text-[9.5px] md:text-[10px] font-semibold tracking-[0.01em] sm:tracking-[0.05em] text-[#1F1915] uppercase leading-[1.2] font-serif">
          INTERNATIONAL
        </span>
        <span className="text-[6.5px] sm:text-[9.5px] md:text-[10px] font-semibold tracking-[0.01em] sm:tracking-[0.05em] text-[#1F1915] uppercase leading-[1.2] font-serif">
          GEMOLOGICAL
        </span>
        <span className="text-[6.5px] sm:text-[9.5px] md:text-[10px] font-semibold tracking-[0.01em] sm:tracking-[0.05em] text-[#1F1915] uppercase leading-[1.2] font-serif">
          INSTITUTE
        </span>
      </div>
    </div>
  );
}

/** Gemological Science International Badge */
function GsiLogo() {
  return (
    <div className="flex items-center justify-center select-none min-w-0">
      <div className="relative h-6 w-6 sm:h-10 sm:w-10 md:h-11 md:w-11 shrink-0 overflow-hidden rounded-md bg-[#386488] p-0.5 sm:p-1 shadow-2xs flex items-center justify-center">
        {/* 3D Wireframe diamond crystal */}
        <svg
          viewBox="0 0 32 32"
          className="h-4 w-4 sm:h-6 sm:w-6 md:h-7 md:w-7 text-white/90"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="16,4 27,11 16,28 5,11" />
          <polygon points="16,4 20,11 16,28 12,11" />
          <line x1="5" y1="11" x2="27" y2="11" />
        </svg>
        <span className="absolute bottom-0.5 right-0.5 sm:right-1 text-[4px] sm:text-[6.5px] font-bold tracking-tighter text-white/90">
          GSI
        </span>
      </div>
      {/* Delicate vertical divider line */}
      <div className="h-5 sm:h-8 w-px bg-[#E8E1D7] mx-1 sm:mx-3 md:mx-4 shrink-0" />
      <div className="flex flex-col text-left min-w-0">
        <span className="text-[13px] sm:text-[23px] md:text-[25px] font-black tracking-tight text-[#2B5478] leading-none font-sans">
          GSI
        </span>
      </div>
    </div>
  );
}

export function JewelryServiceBenefits({
  title = "100% Certified by International Standards",
  subtitle,
  className,
}: JewelryServiceBenefitsProps) {
  const displaySubtitle =
    subtitle && subtitle.trim()
      ? subtitle
      : "Trusted certifications for purity, authenticity, and quality assurance";

  return (
    <section className={cn("py-6 sm:py-12 md:py-14 bg-[#FAF8F5]", className)}>
      <div className="mx-auto px-3 sm:px-6 w-full max-w-[1060px]">
        {/* Section Header */}
        <div className="text-center mb-4 sm:mb-8">
          <LotusFlowerMotif />
          {title ? (
            <h2 className="font-serif text-[18px] sm:text-[25px] md:text-[28px] font-normal tracking-[0.01em] text-[#2C1E16]">
              {title}
            </h2>
          ) : null}
          {displaySubtitle ? (
            <p className="mt-1 sm:mt-1.5 text-[11px] sm:text-[13.5px] text-[#7A6A5E] font-normal tracking-wide">
              {displaySubtitle}
            </p>
          ) : null}
        </div>

        {/* 3 Certification Cards: Horizontal on Mobile & Desktop */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-5 min-w-0">
          {/* Card 1: BIS Hallmark */}
          <div className="min-w-0 flex h-[62px] sm:h-[84px] md:h-[90px] items-center justify-center rounded-xl sm:rounded-2xl border border-[#EDE5DA] bg-white px-1 sm:px-4 shadow-[0_2px_8px_rgba(0,0,0,0.02)] transition-all duration-300 hover:border-[#D4B996] hover:shadow-md">
            <BisHallmarkLogo />
          </div>

          {/* Card 2: IGI */}
          <div className="min-w-0 flex h-[62px] sm:h-[84px] md:h-[90px] items-center justify-center rounded-xl sm:rounded-2xl border border-[#EDE5DA] bg-white px-1 sm:px-4 shadow-[0_2px_8px_rgba(0,0,0,0.02)] transition-all duration-300 hover:border-[#D4B996] hover:shadow-md">
            <IgiLogo />
          </div>

          {/* Card 3: GSI */}
          <div className="min-w-0 flex h-[62px] sm:h-[84px] md:h-[90px] items-center justify-center rounded-xl sm:rounded-2xl border border-[#EDE5DA] bg-white px-1 sm:px-4 shadow-[0_2px_8px_rgba(0,0,0,0.02)] transition-all duration-300 hover:border-[#D4B996] hover:shadow-md">
            <GsiLogo />
          </div>
        </div>
      </div>
    </section>
  );
}
