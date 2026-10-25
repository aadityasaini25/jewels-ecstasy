import { cn } from "@/lib/utils";

interface JewelryServiceBenefitsProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

/** Official Bureau of Indian Standards Hallmark Badge */
function BisHallmarkLogo() {
  return (
    <div className="flex items-center gap-1.5 sm:gap-3.5 xl:gap-4 select-none">
      <svg
        viewBox="0 0 70 54"
        className="h-6 sm:h-11 md:h-12 xl:h-14 w-auto text-[#1A1A1A] shrink-0"
        fill="currentColor"
        aria-hidden="true"
      >
        {/* Outer triangle */}
        <polygon points="35,2 68,52 2,52" fill="none" stroke="currentColor" strokeWidth="4.5" />
        {/* Inner triangular core and center dot */}
        <polygon points="35,16 54,45 16,45" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="35" cy="33" r="3.5" fill="currentColor" />
        {/* Hindi hallmark subscript */}
        <text
          x="35"
          y="52"
          textAnchor="middle"
          fontSize="4"
          fill="currentColor"
          fontFamily="sans-serif"
          letterSpacing="0.5"
        >
          मानक: पथप्रदर्शक:
        </text>
      </svg>
      <div className="flex flex-col text-left">
        <span className="text-[11px] sm:text-[19px] md:text-[21px] xl:text-[23px] font-black tracking-tight text-[#1A1A1A] leading-tight font-serif">
          BIS
        </span>
        <span className="text-[9px] sm:text-[15px] md:text-[16px] xl:text-[18px] font-semibold tracking-tight text-[#1A1A1A] leading-tight font-serif">
          Hallmark
        </span>
      </div>
    </div>
  );
}

/** International Gemological Institute Badge */
function IgiLogo() {
  return (
    <div className="flex items-center gap-1.5 sm:gap-3.5 xl:gap-4 select-none">
      <svg
        viewBox="0 0 56 46"
        className="h-6 sm:h-11 md:h-12 xl:h-14 w-auto text-[#1A1A1A] shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        aria-hidden="true"
      >
        {/* Table & crown */}
        <polygon points="12,14 44,14 54,26 2,26" />
        <line x1="20" y1="14" x2="16" y2="26" />
        <line x1="28" y1="14" x2="28" y2="26" />
        <line x1="36" y1="14" x2="40" y2="26" />
        {/* Pavilion */}
        <polygon points="2,26 54,26 28,44" />
        <line x1="16" y1="26" x2="28" y2="44" />
        <line x1="28" y1="26" x2="28" y2="44" />
        <line x1="40" y1="26" x2="28" y2="44" />
        {/* IGI letters */}
        <text
          x="28"
          y="22"
          textAnchor="middle"
          fontSize="7"
          fontWeight="bold"
          fill="currentColor"
          stroke="none"
          fontFamily="serif"
        >
          IGI
        </text>
      </svg>
      <div className="flex flex-col text-left">
        <span className="text-[7.5px] sm:text-[12px] md:text-[13px] xl:text-[14px] font-bold tracking-wider text-[#1A1A1A] uppercase leading-tight font-serif">
          International
        </span>
        <span className="text-[7.5px] sm:text-[12px] md:text-[13px] xl:text-[14px] font-bold tracking-wider text-[#1A1A1A] uppercase leading-tight font-serif">
          Gemological
        </span>
        <span className="text-[7.5px] sm:text-[12px] md:text-[13px] xl:text-[14px] font-bold tracking-wider text-[#1A1A1A] uppercase leading-tight font-serif">
          Institute
        </span>
      </div>
    </div>
  );
}

/** Gemological Science International Badge */
function GsiLogo() {
  return (
    <div className="flex items-center gap-1.5 sm:gap-3.5 xl:gap-4 select-none">
      <div className="relative h-6 w-6 sm:h-12 sm:w-12 md:h-13 md:w-13 xl:h-15 xl:w-15 shrink-0 overflow-hidden rounded bg-gradient-to-br from-[#4A7B9D] to-[#2B547E] p-0.5 sm:p-1 shadow-sm flex items-center justify-center">
        {/* 3D Wireframe diamond crystal */}
        <svg
          viewBox="0 0 32 32"
          className="h-4 w-4 sm:h-8 sm:w-8 md:h-9 md:w-9 xl:h-10 xl:w-10 text-white/85"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="16,3 27,11 16,29 5,11" />
          <polygon points="16,3 20,11 16,29 12,11" />
          <line x1="5" y1="11" x2="27" y2="11" />
        </svg>
        <span className="absolute bottom-0 right-0.5 text-[5px] sm:text-[8px] xl:text-[9px] font-extrabold tracking-tighter text-white/95">
          GSI
        </span>
      </div>
      <div className="flex flex-col text-left">
        <span className="text-[15px] sm:text-[28px] md:text-[31px] xl:text-[35px] font-extrabold tracking-tighter text-[#305370] leading-none font-sans">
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
  return (
    <section className={cn("py-4 sm:py-10 lg:py-12 xl:py-14 bg-white", className)}>
      <div className="mx-auto px-3 sm:px-6 lg:px-8 w-full max-w-[1240px] xl:max-w-[1400px] 2xl:max-w-[1560px]">
        {/* Section Header */}
        {title ? (
          <div className="text-center mb-3.5 sm:mb-8 xl:mb-10">
            <h2 className="font-serif text-[15px] sm:text-2xl md:text-[26px] xl:text-[29px] 2xl:text-[32px] font-normal tracking-[0.02em] sm:tracking-[0.04em] text-[#1A1A1A]">
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-1 sm:mt-2 text-[11px] sm:text-sm xl:text-base text-muted-foreground font-normal tracking-wide">
                {subtitle}
              </p>
            ) : null}
          </div>
        ) : null}

        {/* 3 Certification Cards: Clean, Professional, Uniform */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-6 xl:gap-8 min-w-0">
          {/* Card 1: BIS Hallmark */}
          <div className="min-w-0 flex h-14 sm:h-28 md:h-32 xl:h-36 items-center justify-center rounded-lg sm:rounded-xl border border-[#E5E7EB] bg-white px-1 sm:px-6 sm:py-4 xl:px-8 xl:py-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-gray-400/70 hover:shadow-sm overflow-hidden">
            <BisHallmarkLogo />
          </div>

          {/* Card 2: IGI */}
          <div className="min-w-0 flex h-14 sm:h-28 md:h-32 xl:h-36 items-center justify-center rounded-lg sm:rounded-xl border border-[#E5E7EB] bg-white px-1 sm:px-6 sm:py-4 xl:px-8 xl:py-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-gray-400/70 hover:shadow-sm overflow-hidden">
            <IgiLogo />
          </div>

          {/* Card 3: GSI */}
          <div className="min-w-0 flex h-14 sm:h-28 md:h-32 xl:h-36 items-center justify-center rounded-lg sm:rounded-xl border border-[#E5E7EB] bg-white px-1 sm:px-6 sm:py-4 xl:px-8 xl:py-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-gray-400/70 hover:shadow-sm overflow-hidden">
            <GsiLogo />
          </div>
        </div>
      </div>
    </section>
  );
}
