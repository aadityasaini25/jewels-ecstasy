"use client";

import { useState, useMemo, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import Link from "@/components/language/link";
import { type Locale } from "@/config/i18n.config";
import { toast } from "sonner";
import {
  Phone,
  Mail,
  ArrowRight,
  ArrowUp,
  MessageCircle,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { GovtLicenseModal } from "@/components/store/govt-license-modal";

export interface JoyalukkasFooterProps {
  locale: Locale;
  variant?: "full" | "compact";
  templateType?: string;
}

/**
 * Checks whether a given pathname matches the homepage route.
 * Handles root `/`, locale roots like `/en` or `/hi`, and trailing slashes.
 */
function isHomepagePath(pathname: string | null | undefined, locale?: string): boolean {
  if (!pathname) return false;
  const normalized = pathname.length > 1 && pathname.endsWith("/")
    ? pathname.slice(0, -1)
    : pathname;

  if (normalized === "" || normalized === "/") {
    return true;
  }

  if (locale && (normalized === `/${locale}` || normalized === `/${locale.toLowerCase()}`)) {
    return true;
  }

  // Any standard 2-letter or BCP47 language code prefix as the entire path
  if (/^\/[a-z]{2}(?:-[a-zA-Z]{2})?$/i.test(normalized)) {
    return true;
  }

  return false;
}

/* ==========================================================================
   AUTHENTIC ICONS & BADGES (Matching Reference Screenshot)
   ========================================================================== */

// Social Media Icons (Circular Peach/Coral Backgrounds with White Icons)
const SocialFacebook = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-white" aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const SocialInstagram = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-white" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const SocialXTwitter = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-white" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const SocialWhatsApp = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-white" aria-hidden="true">
    <path d="M12.031 0C5.396 0 .029 5.367.029 12.002c0 2.118.553 4.186 1.606 6.009L0 24l6.169-1.617a11.96 11.96 0 0 0 5.862 1.523h.005c6.632 0 12-5.368 12-12.003 0-3.208-1.25-6.223-3.518-8.49A11.93 11.93 0 0 0 12.031 0zm0 21.894h-.004a9.92 9.92 0 0 1-5.061-1.39l-.363-.215-3.761.986 1.004-3.666-.236-.376a9.94 9.94 0 0 1-1.527-5.231c0-5.485 4.463-9.949 9.953-9.949 2.656 0 5.154 1.035 7.03 2.912a9.88 9.88 0 0 1 2.91 7.034c0 5.487-4.463 9.949-9.946 9.949zm5.452-7.447c-.299-.149-1.768-.872-2.042-.971-.274-.1-.473-.149-.672.149-.199.299-.772.971-.946 1.17-.174.199-.348.224-.647.075-.299-.149-1.264-.466-2.408-1.486-.889-.793-1.49-1.773-1.664-2.072-.174-.299-.019-.461.13-.61.134-.133.299-.348.448-.523.149-.174.199-.298.299-.497.1-.199.05-.373-.025-.522-.075-.149-.672-1.62-.921-2.217-.243-.581-.49-.502-.672-.512l-.573-.01c-.199 0-.523.075-.797.373s-1.045 1.02-1.045 2.488 1.07 2.886 1.219 3.085c.149.199 2.105 3.215 5.1 4.508.713.308 1.27.493 1.704.63.716.228 1.368.196 1.883.119.574-.086 1.768-.722 2.017-1.419.249-.697.249-1.294.174-1.418-.075-.124-.274-.199-.573-.348z" />
  </svg>
);

// Payment Method Logos (Mastercard, Maestro, Visa, Amex, NetBanking)
const MaestroLogo = () => (
  <span className="inline-flex items-center justify-center h-6 px-1.5 bg-white border border-[#E5D7CB] rounded shadow-xs" title="Maestro">
    <svg viewBox="0 0 32 20" className="h-4 w-auto">
      <circle cx="11" cy="10" r="7" fill="#EB001B" />
      <circle cx="21" cy="10" r="7" fill="#00A2E5" />
      <path d="M16 4.75a6.97 6.97 0 0 0-2.38 5.25c0 2.15.97 4.07 2.38 5.25a6.97 6.97 0 0 0 2.38-5.25c0-2.15-.97-4.07-2.38-5.25z" fill="#7375D8" />
    </svg>
    <span className="text-[9px] font-bold text-[#002D62] ml-1 tracking-tighter">Maestro</span>
  </span>
);

const MastercardLogo = () => (
  <span className="inline-flex items-center justify-center h-6 px-1.5 bg-white border border-[#E5D7CB] rounded shadow-xs" title="Mastercard">
    <svg viewBox="0 0 32 20" className="h-4 w-auto">
      <circle cx="11" cy="10" r="7" fill="#EB001B" />
      <circle cx="21" cy="10" r="7" fill="#F79E1B" />
      <path d="M16 4.75a6.97 6.97 0 0 0-2.38 5.25c0 2.15.97 4.07 2.38 5.25a6.97 6.97 0 0 0 2.38-5.25c0-2.15-.97-4.07-2.38-5.25z" fill="#FF5F00" />
    </svg>
    <span className="text-[9px] font-bold text-[#141414] ml-1 tracking-tighter">mastercard</span>
  </span>
);

const VisaLogo = () => (
  <span className="inline-flex items-center justify-center h-6 px-2 bg-white border border-[#E5D7CB] rounded shadow-xs" title="VISA">
    <span className="text-[11px] font-black italic tracking-wider text-[#1A1F71] font-serif">VISA</span>
  </span>
);

const AmexLogo = () => (
  <span className="inline-flex items-center justify-center h-6 px-1.5 bg-[#006FCF] text-white rounded font-bold text-[8px] tracking-tight uppercase shadow-xs" title="American Express">
    AMERICAN EXPRESS
  </span>
);

const NetBankingLogo = () => (
  <span className="inline-flex items-center justify-center h-6 px-1.5 bg-[#004B8D] text-white rounded font-semibold text-[8.5px] tracking-tight shadow-xs" title="Net Banking">
    Net Banking
  </span>
);


/* ==========================================================================
   MAIN COMPONENT: JOYALUKKAS EXACT FOOTER RECREATION
   ========================================================================== */

export function JoyalukkasFooter({
  locale,
  variant,
  templateType,
}: JoyalukkasFooterProps) {
  const pathname = usePathname();

  const isFull = useMemo(() => {
    if (variant === "full") return true;
    if (variant === "compact") return false;
    if (templateType === "home") return true;
    if (templateType && templateType !== "home") return false;
    return isHomepagePath(pathname, locale);
  }, [variant, templateType, pathname, locale]);

  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const toggleAccordion = (id: string) => {
    setOpenAccordion((prev) => (prev === id ? null : id));
  };

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setEmail("");
      toast.success("Thank you for joining our newsletter!");
    }, 600);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Six Columns exactly matching the Reference Screenshot
  const navColumns = [
    {
      id: "about",
      title: "About",
      links: [
        { label: "About Us", href: "/about" },
        { label: "History - The Journey", href: "/about" },
        { label: "Awards", href: "/about" },
        { label: "Social Initiatives", href: "/about" },
        { label: "Career", href: "/about" },
        { label: "FAQ's", href: "/faq" },
      ],
    },
    {
      id: "guide",
      title: "Jewellery Guide",
      links: [
        { label: "Jewellery Education", href: "/about" },
        { label: "Know Your Gold", href: "/categories/gold-jewellery" },
        { label: "Know Your Diamond", href: "/categories/diamond-jewellery" },
        { label: "Know Your Gemstone", href: "/products" },
        { label: "Know Your Silver", href: "/products" },
        { label: "Bangle Size Guide", href: "/products" },
        { label: "Ring Size Guide", href: "/products" },
        { label: "Jewellery Care", href: "/about" },
        { label: "Platinum Care", href: "/about" },
      ],
    },
    {
      id: "media",
      title: "Media",
      links: [
        { label: "Our Blogs", href: "/blog" },
        { label: "Latest Promotion", href: "/products" },
        { label: "Testimonials", href: "/about" },
        { label: "Video Campaign", href: "/about" },
        { label: "News & Events", href: "/blog" },
        { label: "Investor Relations", href: "/about" },
      ],
    },
    {
      id: "policies",
      title: "Policies",
      links: [
        { label: "Disclaimer", href: "/disclaimer" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Shipping Policy", href: "/about" },
        { label: "Terms & Conditions", href: "/terms" },
        { label: "Return & Refund", href: "/returns" },
        { label: "Govt. Registration (GST)", href: "/licence.pdf" },
        { label: "Exchange", href: "/returns" },
        { label: "Buyback Policy", href: "/about" },
      ],
    },
    {
      id: "quick-links",
      title: "Quick Links",
      links: [
        { label: "Track My Order", href: "/track-order" },
        { label: "Scheme Payments", href: "/account" },
        { label: "Jewellery Purchase Scheme", href: "/products" },
        { label: "Buy Gift Card", href: "/products" },
        { label: "Corporate Gifting", href: "/contact" },
        { label: "Advance Booking", href: "/products" },
        { label: "Fraud Alert", href: "/terms" },
      ],
    },
  ];

  return (
    <footer className="w-full bg-[#FAF3EB] text-[#2F2926] font-sans border-t border-[#EBDACD] relative z-20">
      
      {/* ====================================================================
          SECTION A: NEWSLETTER AND CONTACT TOP BAR (Full Footer Only)
          ==================================================================== */}
      {isFull && (
        <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 border-b border-[#E8D4C4]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
            
            {/* Left: Newsletter Heading & Subtext */}
            <div className="shrink-0 max-w-sm">
              <h3 className="text-[15px] sm:text-[16px] font-semibold text-[#251E1B] tracking-tight">
                Join Our Newsletter Now!
              </h3>
              <p className="text-[11.5px] sm:text-[12px] text-[#635750] mt-0.5 leading-snug">
                Be the first to know about new designs, events, and more!
              </p>
            </div>

            {/* Center: Email Input Field with Right Arrow Submit Icon */}
            <div className="flex-1 max-w-md w-full">
              <form onSubmit={handleSubscribe} className="relative flex items-center">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Your Email"
                  className="w-full bg-white border border-[#E0AFA0] focus:border-[#D16750] text-[12.5px] text-[#251E1B] placeholder:text-[#A3928B] pl-4 pr-11 py-2 rounded-md outline-none transition-colors shadow-2xs"
                  required
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-label="Submit Newsletter Email"
                  className="absolute right-2 p-1.5 text-[#D16750] hover:text-[#B64F39] hover:translate-x-0.5 transition-all cursor-pointer disabled:opacity-50"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Right: Phone & Email Contact Info (Desktop only; on mobile it sits under accordions) */}
            <div className="hidden lg:flex flex-wrap sm:flex-nowrap items-center gap-6 sm:gap-8 shrink-0">
              {/* Call Us */}
              <a
                href="tel:+919876543210"
                className="flex items-center gap-2.5 text-[#251E1B] hover:text-[#D16750] transition-colors group"
              >
                <div className="p-1 rounded-full text-[#D16750]">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="flex flex-col text-left leading-tight">
                  <span className="text-[11px] text-[#786B64]">Call Us</span>
                  <span className="text-[12.5px] font-medium tracking-tight text-[#251E1B] group-hover:text-[#D16750] transition-colors">
                    +91 98765 43210
                  </span>
                </div>
              </a>

              {/* Email Us */}
              <a
                href="mailto:care@jewelsecstasy.com"
                className="flex items-center gap-2.5 text-[#251E1B] hover:text-[#D16750] transition-colors group"
              >
                <div className="p-1 rounded-full text-[#D16750]">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="flex flex-col text-left leading-tight">
                  <span className="text-[11px] text-[#786B64]">Email Us</span>
                  <span className="text-[12.5px] font-medium tracking-tight text-[#251E1B] group-hover:text-[#D16750] transition-colors">
                    care@jewelsecstasy.com
                  </span>
                </div>
              </a>
            </div>

          </div>
        </section>
      )}

      {/* ====================================================================
          SECTION B: FOOTER NAVIGATION (Mobile Accordions / Desktop 6-Column Grid)
          ==================================================================== */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        
        {/* Mobile Accordions (Matching Screenshot 1 Joyalukkas Reference) */}
        <div className="lg:hidden border-t border-b border-[#E8D4C4] -mx-4 sm:mx-0">
          {navColumns.map((col) => {
            const isOpen = openAccordion === col.id;
            return (
              <div key={col.id} className="border-b border-[#E8D4C4] last:border-b-0">
                <button
                  type="button"
                  onClick={() => toggleAccordion(col.id)}
                  className="w-full py-3 px-4 flex items-center justify-between text-left text-[13.5px] font-medium text-[#1F1A17] hover:text-[#D16750] transition-colors focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span>{col.title}</span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 text-[#841319] transition-transform duration-200",
                      isOpen ? "rotate-180" : "-rotate-90"
                    )}
                  />
                </button>
                {isOpen && (
                  <ul className="pb-3 px-4 space-y-2 text-[12px] text-[#554B46] bg-[#FAF5EE]">
                    {col.links.map((link, idx) => (
                      <li key={idx}>
                        <Link
                          href={link.href}
                          className="hover:text-[#D16750] transition-colors inline-block"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile Contact & Help Desk Info (Directly below accordions, matching Reference) */}
        <div className="lg:hidden py-5 space-y-4 border-b border-[#E8D4C4]">
          {/* Side-by-side Call Us & Email Us cards */}
          <div className="grid grid-cols-2 gap-2 sm:gap-2.5 min-w-0">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-1.5 sm:gap-2 p-2 sm:p-2.5 rounded-lg border border-[#E8D4C4] bg-white text-[#251E1B] min-w-0"
            >
              <Phone className="w-4 h-4 text-[#841319] shrink-0" />
              <div className="flex flex-col text-left leading-tight min-w-0 flex-1">
                <span className="text-[9.5px] sm:text-[10px] text-[#786B64]">Call Us</span>
                <span className="text-[10.5px] sm:text-[11px] font-medium text-[#841319] truncate block max-w-full">+91 98765 43210</span>
              </div>
            </a>
            <a
              href="mailto:care@jewelsecstasy.com"
              className="flex items-center gap-1.5 sm:gap-2 p-2 sm:p-2.5 rounded-lg border border-[#E8D4C4] bg-white text-[#251E1B] min-w-0"
            >
              <Mail className="w-4 h-4 text-[#841319] shrink-0" />
              <div className="flex flex-col text-left leading-tight min-w-0 flex-1">
                <span className="text-[9.5px] sm:text-[10px] text-[#786B64]">Email Us</span>
                <span className="text-[10.5px] sm:text-[11px] font-medium text-[#841319] truncate block max-w-full">care@jewelsecstasy.com</span>
              </div>
            </a>
          </div>

          {/* Help Desk Info */}
          <div>
            <h4 className="text-[13.5px] font-semibold text-[#1F1A17] mb-1.5">Help Desk</h4>
            <div className="text-[11.5px] text-[#554B46] space-y-1">
              <p>Ph: +91 98765 43210</p>
              <p className="text-[10.5px] text-[#756A63]">(Mon To Saturday 10AM-7:00PM)</p>
              <p className="pt-0.5">
                GSTIN: <span className="font-mono text-[#841319] font-medium">27OVIPS7123H2ZV</span>
              </p>
              <p>
                General: <a href="mailto:care@jewelsecstasy.com" className="text-[#841319] underline">care@jewelsecstasy.com</a>
              </p>
              <p>
                Corporate: <a href="mailto:corporate@jewelsecstasy.com" className="text-[#841319] underline">corporate@jewelsecstasy.com</a>
              </p>
              <div className="pt-1">
                <GovtLicenseModal />
              </div>
            </div>
          </div>

          {/* Contact Us & Find a Store Buttons */}
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <Link
              href="/contact"
              className="flex-1 min-w-0 py-1.5 text-center text-[11.5px] font-medium text-[#841319] border border-[#841319] rounded hover:bg-[#841319] hover:text-white transition-colors truncate"
            >
              Contact us
            </Link>
            <Link
              href="/contact"
              className="flex-1 min-w-0 py-1.5 text-center text-[11.5px] font-medium text-[#841319] border border-[#841319] rounded hover:bg-[#841319] hover:text-white transition-colors truncate"
            >
              Find a Store
            </Link>
          </div>

          {/* Social Media Icons Row */}
          <div className="flex items-center gap-2.5 pt-1">
            <span aria-label="Facebook" className="w-7 h-7 rounded-full bg-[#EFA992] flex items-center justify-center">
              <SocialFacebook />
            </span>
            <span aria-label="Instagram" className="w-7 h-7 rounded-full bg-[#EFA992] flex items-center justify-center">
              <SocialInstagram />
            </span>
            <span aria-label="X Twitter" className="w-7 h-7 rounded-full bg-[#EFA992] flex items-center justify-center">
              <SocialXTwitter />
            </span>
            <span aria-label="WhatsApp" className="w-7 h-7 rounded-full bg-[#EFA992] flex items-center justify-center">
              <SocialWhatsApp />
            </span>
          </div>
        </div>

        {/* Desktop Six-Column Grid (Preserved 100% for Desktop Viewports) */}
        <div className="hidden lg:grid lg:grid-cols-6 gap-x-6 gap-y-8">
          
          {/* Columns 1 - 5 */}
          {navColumns.map((col) => (
            <div key={col.id} className="flex flex-col">
              <h4 className="text-[13px] sm:text-[13.5px] font-semibold text-[#1F1A17] tracking-tight mb-3">
                {col.title}
              </h4>
              <ul className="space-y-1.5 text-[11.5px] text-[#554B46]">
                {col.links.map((link, idx) => (
                  <li key={idx}>
                    <Link
                      href={link.href}
                      className="hover:text-[#D16750] transition-colors duration-150 inline-block leading-snug"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Column 6: Help Desk */}
          <div className="flex flex-col col-span-2 sm:col-span-1">
            <h4 className="text-[13px] sm:text-[13.5px] font-semibold text-[#1F1A17] tracking-tight mb-3">
              Help Desk
            </h4>
            
            <div className="text-[11px] text-[#554B46] space-y-1 leading-snug">
              <p>Ph: +91 98765 43210</p>
              <p className="text-[10px] text-[#756A63]">(Mon To Saturday 10AM-7:00PM)</p>
              <p className="pt-0.5">
                GSTIN: <span className="font-mono text-[#D16750] font-semibold">27OVIPS7123H2ZV</span>
              </p>
              <p>
                General:{" "}
                <a href="mailto:care@jewelsecstasy.com" className="text-[#D16750] hover:underline font-medium">
                  care@jewelsecstasy.com
                </a>
              </p>
              <p>
                Corporate:{" "}
                <a href="mailto:corporate@jewelsecstasy.com" className="text-[#D16750] hover:underline font-medium">
                  corporate@jewelsecstasy.com
                </a>
              </p>
              <div className="pt-1">
                <GovtLicenseModal />
              </div>
            </div>

            {/* Outlined Action Buttons */}
            <div className="flex items-center gap-2 mt-3.5">
              <Link
                href="/contact"
                className="flex-1 py-1 px-2.5 text-center text-[11px] font-medium text-[#D16750] border border-[#E0AFA0] rounded hover:bg-[#D16750] hover:text-white transition-all duration-150"
              >
                Contact us
              </Link>
              <Link
                href="/contact"
                className="flex-1 py-1 px-2.5 text-center text-[11px] font-medium text-[#D16750] border border-[#E0AFA0] rounded hover:bg-[#D16750] hover:text-white transition-all duration-150 whitespace-nowrap"
              >
                Find a Store
              </Link>
            </div>

            {/* Circular Social Media Icons (No links) */}
            <div className="flex items-center gap-2 mt-4">
              <span
                aria-label="Facebook"
                className="w-7 h-7 rounded-full bg-[#EFA992] flex items-center justify-center select-none"
              >
                <SocialFacebook />
              </span>
              <span
                aria-label="Instagram"
                className="w-7 h-7 rounded-full bg-[#EFA992] flex items-center justify-center select-none"
              >
                <SocialInstagram />
              </span>
              <span
                aria-label="X Twitter"
                className="w-7 h-7 rounded-full bg-[#EFA992] flex items-center justify-center select-none"
              >
                <SocialXTwitter />
              </span>
              <span
                aria-label="WhatsApp"
                className="w-7 h-7 rounded-full bg-[#EFA992] flex items-center justify-center select-none"
              >
                <SocialWhatsApp />
              </span>
            </div>

          </div>

        </div>
      </section>

      {/* ====================================================================
          SECTION C.1: STATUTORY COMPLIANCE & LEGAL ENTITY DISCLOSURE
          ==================================================================== */}
      <section className="border-t border-[#E8D4C4] bg-[#FAF1E6] py-3 text-[#5A4E47]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
          <div className="space-y-0.5 text-[11px] leading-relaxed">
            <p className="font-medium text-[#251E1B]">
              <strong>Legal Entity:</strong> NEEL HITESH SONAR (Proprietor) &bull; <strong>Trade Name:</strong> KESHAV GOLD &bull; <strong>Platform:</strong> jewelsecstasy.com
            </p>
            <p className="text-[10.5px] text-[#73655C]">
              <strong>GSTIN:</strong> 27OVIPS7123H2ZV (Form GST REG-06) &bull; <strong>Registered Address:</strong> Floor 1, S. N. 1546, Chavdi Chawk, Kukdel, Shahada, Nandurbar, Maharashtra - 425409 &bull; <strong>Grievance Officer:</strong> Neel Hitesh Sonar (<a href="mailto:grievance@jewelsecstasy.com" className="text-[#841319] underline">grievance@jewelsecstasy.com</a>)
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-2">
            <GovtLicenseModal>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#FFFDF9] border border-[#D8C5A8] text-xs font-semibold text-[#61101E] shadow-2xs transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#008A12]" />
                <span>Govt. Registration Certificate</span>
              </button>
            </GovtLicenseModal>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION C.2: APP DOWNLOADS, COPYRIGHT & PAYMENT METHODS
          ==================================================================== */}
      <section className="border-t border-b border-[#E8D4C4] bg-[#FAF3EB] py-3.5">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Left: Copyright */}
          <div className="text-[11px] text-[#635750] text-center md:text-left">
            ©Jewels Ecstasy. {new Date().getFullYear()}. All rights reserved
          </div>

          {/* Right: Payment Method Badges */}
          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            <MaestroLogo />
            <MastercardLogo />
            <VisaLogo />
            <AmexLogo />
            <NetBankingLogo />
          </div>

        </div>
      </section>

      {/* ====================================================================
          SECTION D: SEO CONTENT AREA (Full Footer Only)
          ==================================================================== */}
      {isFull && (
        <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 text-[11px] sm:text-[11.5px] text-[#4F4744] leading-relaxed">
          
          {/* 1. Buy Jewellery Online From Jewels Ecstasy */}
          <div className="mb-4.5">
            <h4 className="text-[12.5px] sm:text-[13px] font-semibold text-[#251E1B] tracking-tight mb-1">
              Buy Jewellery Online From Jewels Ecstasy
            </h4>
            <p>
              Jewels Ecstasy is a premium shopping destination for gold and diamond jewellery dedicated to embellishing your everyday moments and milestones with elegance. We specialise in crafting diverse jewellery pieces suitable for men, women, and children of all ages. Incorporating glamour and sophistication, our jewellery adds finesse to any occasion, be it for regular use or special events.
            </p>
          </div>

          {/* 2. Shop Latest Jewellery Designs for Every Occasion */}
          <div className="mb-4.5">
            <h4 className="text-[12.5px] sm:text-[13px] font-semibold text-[#251E1B] tracking-tight mb-1">
              Shop Latest Jewellery Designs for Every Occasion
            </h4>
            <p>
              Our <strong className="font-semibold text-[#251E1B]">latest jewellery designs</strong>, available at our online and offline stores, are crafted to perfection, so you can discover their timeless elegance. Whether it is your wedding day, birthday party, or corporate event, our jewellery collections, available both at our online and offline jewellery stores, includes a range of different styles that have been imagined and brought to life with intricate detailing.
            </p>
          </div>

          {/* 3. Purchase Exquisite Jewellery from Our Assorted Brands */}
          <div className="mb-4.5">
            <h4 className="text-[12.5px] sm:text-[13px] font-semibold text-[#251E1B] tracking-tight mb-1">
              Purchase Exquisite Jewellery from Our Assorted Brands
            </h4>
            <p>
              We take great pride in the exclusive collection of brands we house, each with its unique design, aimed at raising your special day&apos;s charm, thereby making it more memorable. Some of our major brands include Sita Kalyanam, Yuva, Pride, Ratna, Apurva, Eleganza, Veda, and Li&apos;l Joy, among others.
            </p>
          </div>

          {/* 4. Explore Exquisite Jewellery from Our Wide-ranging Brands */}
          <div className="mb-4.5">
            <h4 className="text-[12.5px] sm:text-[13px] font-semibold text-[#251E1B] tracking-tight mb-1">
              Explore Exquisite Jewellery from Our Wide-ranging Brands
            </h4>
            <p className="mb-2">
              Our brands, each having a distinct motif, showcase the wide range of designs that cater to varied tastes:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-[11px] sm:text-[11.5px] marker:text-[#4F4744]">
              <li>
                <strong className="font-semibold text-[#251E1B]">Yuva:</strong> Featuring artistic 18KT gold pieces, Yuva connects with the lively, youthful generation through innovative jewellery designs symbolising daily life and emotions.
              </li>
              <li>
                <strong className="font-semibold text-[#251E1B]">Sita Kalyanam:</strong> This brand&apos;s collection encapsulates Indian wedding traditions and the legendary love story of Lord Ram and Sita, as mentioned in the epic Ramayana.
              </li>
              <li>
                <strong className="font-semibold text-[#251E1B]">Pride:</strong> Pride presents meticulously cut diamond jewellery that adds a bold, stylish edge to any attire.
              </li>
              <li>
                <strong className="font-semibold text-[#251E1B]">Veda:</strong> Crafted after deriving inspiration from ancient temples, the Veda collection exemplifies the grandiosity of Jewels Ecstasy with research-driven, intricately designed pieces.
              </li>
              <li>
                <strong className="font-semibold text-[#251E1B]">Ratna:</strong> Flaunting an assortment of traditional and contemporary designs crafted from 22 KT and premium gemstones, Ratna is a reflection of the adept craftsmanship of India&apos;s top designers and artisans.
              </li>
              <li>
                <strong className="font-semibold text-[#251E1B]">Apurva:</strong> Drawing inspiration from the contemporary heroine, Apurva presents a collection of ethno-contemporary designs that sync with today&apos;s women&apos;s personas.
              </li>
              <li>
                <strong className="font-semibold text-[#251E1B]">Eleganza:</strong> This collection signifies royal women&apos;s admiration for pristine, uncut diamond jewellery. Enlightened with the most exquisite uncut diamonds onboard 22 KT, the Eleganza collection is truly upscale.
              </li>
              <li>
                <strong className="font-semibold text-[#251E1B]">Li&apos;l Joy:</strong> Showcasing alluring collections for children, Li&apos;l Joy presents delightful, stylish designs influenced by popular cartoons and the mesmerising beauty of nature.
              </li>
            </ul>
            <p className="mt-2">
              Each brand strives to enhance your inner radiance and distinguish your persona, adding considerable charm and relevance to your special occasion.
            </p>
          </div>

          {/* 5. Wedding Collection */}
          <div className="mb-4.5">
            <h4 className="text-[12.5px] sm:text-[13px] font-semibold text-[#251E1B] tracking-tight mb-1">
              Wedding Collection
            </h4>
            <p>
              Our wedding collection serves as a reflection of the rich wedding traditions of India. Right from beautifully designed necklaces to elegant rings, we offer a complete <strong className="font-semibold text-[#251E1B]">wedding jewellery</strong> range that not only complements your wedding ensemble but also creates a unique wedding identity.
            </p>
          </div>

          {/* 6. Jewels Ecstasy: Your Trusted Online Jewellery Store in India */}
          <div className="mb-5">
            <h4 className="text-[12.5px] sm:text-[13px] font-semibold text-[#251E1B] tracking-tight mb-1">
              Jewels Ecstasy: Your Trusted Online Jewellery Store in India
            </h4>
            <p className="mb-2">
              We firmly believe in earning the trust of our customers, and our highly transparent dealings are a testament to that belief. We strive to provide our customers with the best online jewellery shopping experience.
            </p>
            <p className="mb-2 font-medium text-[#251E1B]">
              We offer you Exclusive Features of Jewels Ecstasy that differentiate us from others in the market :
            </p>
            <ul className="list-disc pl-5 space-y-1 text-[11px] sm:text-[11.5px] marker:text-[#4F4744]">
              <li>
                <strong className="font-semibold text-[#251E1B]">Easy Exchange:</strong> You can easily exchange your purchase from any of our showrooms across the globe.
              </li>
              <li>
                <strong className="font-semibold text-[#251E1B]">Certified Jewellery:</strong> Quality is our priority. We provide certified jewellery, offering you nothing but the most authentic and top-quality products.
              </li>
              <li>
                <strong className="font-semibold text-[#251E1B]">14 Days Return:</strong> If not satisfied with a product, we facilitate a 14-day return policy.
              </li>
              <li>
                <strong className="font-semibold text-[#251E1B]">Lifetime Product Service:</strong> We offer a lifetime product service to ensure that your jewellery retains its charm forever.
              </li>
              <li>
                <strong className="font-semibold text-[#251E1B]">200+ Showrooms:</strong> Along with our online jewellery store, we serve our customers globally. Wherever you are, find a Jewels Ecstasy showroom near you.
              </li>
            </ul>
            <p className="mt-2.5">
              With Jewels Ecstasy, you can raise your style quotient and cherish the joy of exclusive gold, diamond, and platinum jewellery designs and outstanding quality – every day, every moment!
            </p>
          </div>

          {/* 7. Our Popular Jewellery Collections (Horizontal Category Lists with Dividers) */}
          <div className="pt-4 border-t border-[#E8D4C4] space-y-2.5">
            <h4 className="text-[12.5px] sm:text-[13px] font-semibold text-[#251E1B] tracking-tight mb-2">
              Our Popular Jewellery Collections
            </h4>

            {/* Men's Jewellery */}
            <div className="text-[11px] leading-relaxed">
              <strong className="font-semibold text-[#251E1B]">Men&apos;s Jewellery</strong> -{" "}
              <Link href="/categories/rings" className="hover:text-[#D16750]">Men&apos;s Rings</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/bangles" className="hover:text-[#D16750]">Men&apos;s Bangles &amp; Bracelets</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/pendants" className="hover:text-[#D16750]">Men&apos;s Pendants</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/gold-jewellery" className="hover:text-[#D16750]">Men&apos;s Chains</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/earrings" className="hover:text-[#D16750]">Men&apos;s Earrings</Link>
            </div>

            {/* Kid's Jewellery */}
            <div className="text-[11px] leading-relaxed">
              <strong className="font-semibold text-[#251E1B]">Kid&apos;s Jewellery</strong> -{" "}
              <Link href="/categories/earrings" className="hover:text-[#D16750]">Kid&apos;s Earrings</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/pendants" className="hover:text-[#D16750]">Kid&apos;s Pendants</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/bangles" className="hover:text-[#D16750]">Kid&apos;s Bangles &amp; Bracelets</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/rings" className="hover:text-[#D16750]">Kid&apos;s Rings</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/gold-jewellery" className="hover:text-[#D16750]">Kid&apos;s Chains</Link>
            </div>

            {/* Diamond Jewellery */}
            <div className="text-[11px] leading-relaxed">
              <strong className="font-semibold text-[#251E1B]">Diamond Jewellery</strong> -{" "}
              <Link href="/categories/diamond-jewellery" className="hover:text-[#D16750]">Diamond Earrings</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/pendants" className="hover:text-[#D16750]">Diamond Pendants</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/rings" className="hover:text-[#D16750]">Diamond Rings</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/diamond-jewellery" className="hover:text-[#D16750]">Diamond Nosepins</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/bangles" className="hover:text-[#D16750]">Diamond Bangles &amp; Bracelets</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/jewellery-sets" className="hover:text-[#D16750]">Diamond Jewellery Sets</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/mangalsutra" className="hover:text-[#D16750]">Diamond Mangalsutras</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/necklaces" className="hover:text-[#D16750]">Diamond Necklaces</Link>
            </div>

            {/* Gold Jewellery */}
            <div className="text-[11px] leading-relaxed">
              <strong className="font-semibold text-[#251E1B]">Gold Jewellery</strong> -{" "}
              <Link href="/categories/earrings" className="hover:text-[#D16750]">Gold Earrings</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/pendants" className="hover:text-[#D16750]">Gold Pendants</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/rings" className="hover:text-[#D16750]">Gold Rings</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/gold-jewellery" className="hover:text-[#D16750]">Gold Nosepins</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/bangles" className="hover:text-[#D16750]">Gold Bangles &amp; Bracelets</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/gold-jewellery" className="hover:text-[#D16750]">Gold Chains</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/jewellery-sets" className="hover:text-[#D16750]">Gold Jewellery Sets</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/mangalsutra" className="hover:text-[#D16750]">Gold Mangalsutras</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/necklaces" className="hover:text-[#D16750]">Gold Necklaces</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/gold-jewellery" className="hover:text-[#D16750]">Gold Sindoor Box</Link>
            </div>

            {/* Platinum Jewellery */}
            <div className="text-[11px] leading-relaxed">
              <strong className="font-semibold text-[#251E1B]">Platinum Jewellery</strong> -{" "}
              <Link href="/categories/earrings" className="hover:text-[#D16750]">Platinum Earrings</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/rings" className="hover:text-[#D16750]">Platinum Rings</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/bangles" className="hover:text-[#D16750]">Platinum Bangles &amp; Bracelets</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/gold-jewellery" className="hover:text-[#D16750]">Platinum Chains</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/necklaces" className="hover:text-[#D16750]">Platinum Necklaces</Link>
            </div>

            {/* Silver Jewellery */}
            <div className="text-[11px] leading-relaxed">
              <strong className="font-semibold text-[#251E1B]">Silver Jewellery</strong> -{" "}
              <Link href="/categories/bangles" className="hover:text-[#D16750]">Silver Bangles &amp; Bracelets</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/jewellery-sets" className="hover:text-[#D16750]">Silver Jewellery Sets</Link>
              <span className="text-[#B3A196] mx-1.5">|</span>
              <Link href="/categories/gold-jewellery" className="hover:text-[#D16750]">Silver Sindoor Box</Link>
            </div>

          </div>

        </section>
      )}

      {/* ====================================================================
          FLOATING WIDGETS (Matching Reference Bottom Right)
          ==================================================================== */}
      <div className="fixed bottom-[4.5rem] right-3 sm:right-6 lg:bottom-6 lg:right-6 z-40 flex flex-col items-end gap-2.5">
        {/* Back To Top Floating Circle Button */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#D14F36] hover:bg-[#B83E27] text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
        </button>

        {/* "We're Online! How may I help you today?" Floating Bubble */}
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-white text-[#2B2320] border border-[#E8D4C4] pl-2 sm:pl-3.5 pr-2 py-1.5 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-102"
        >
          <span className="hidden sm:inline text-[11.5px] font-medium leading-tight text-left">
            We&apos;re Online! <br />
            <span className="text-[10px] text-[#7A6E67]">How may I help you today?</span>
          </span>
          <div className="w-8 h-8 rounded-full bg-[#D14F36] text-white flex items-center justify-center shrink-0">
            <MessageCircle className="w-4 h-4 fill-current" />
          </div>
        </a>
      </div>

    </footer>
  );
}

/**
 * Standalone compact footer component for category pages, product pages,
 * search, informational, and policy pages.
 */
export function JoyalukkasCompactFooter(
  props: Omit<JoyalukkasFooterProps, "variant">
) {
  return <JoyalukkasFooter {...props} variant="compact" />;
}

/**
 * Standalone full footer component dedicated to the storefront homepage.
 */
export function JoyalukkasFullFooter(
  props: Omit<JoyalukkasFooterProps, "variant">
) {
  return <JoyalukkasFooter {...props} variant="full" />;
}
