"use client";

import { useMemo, useState } from "react";
import { usePathname } from "@/hooks/use-locale-navigation";
import Link from "@/components/language/link";
import { type Locale } from "@/config/i18n.config";
import { Phone, Mail, ArrowUp, MessageCircle, ChevronDown, ShieldCheck, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { GovtLicenseModal } from "@/components/store/govt-license-modal";
import { GOVT_COMPLIANCE_DETAILS } from "@/lib/storefront/govt-compliance";
import type { StoreContact } from "@/lib/storefront/store-contact";

export interface JewelsEcstasyFooterProps {
  locale: Locale;
  variant?: "full" | "compact";
  templateType?: string;
  /** Store contact details and payment methods from Admin → Settings. */
  contact: StoreContact;
  /** Rendered on the server, so the year never differs between server and browser. */
  year: number;
}

/** Root `/`, a locale root like `/en`, with or without a trailing slash. */
function isHomepagePath(pathname: string | null | undefined, locale?: string): boolean {
  if (!pathname) return false;
  const normalized = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  if (normalized === "" || normalized === "/") return true;
  if (locale && normalized.toLowerCase() === `/${locale.toLowerCase()}`) return true;
  return /^\/[a-z]{2}(?:-[a-zA-Z]{2})?$/i.test(normalized);
}

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  facebook: (
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  ),
  instagram: (
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  ),
  youtube: (
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
  ),
  twitter: (
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  ),
  linkedin: (
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  ),
};

type FooterLink = { label: string; href: string; external?: boolean };

/** Only pages that exist. The GST certificate is a static file, so it skips the locale-aware Link. */
const NAV_COLUMNS: Array<{ id: string; title: string; links: FooterLink[] }> = [
  {
    id: "shop",
    title: "Shop",
    links: [
      { label: "All Jewellery", href: "/products" },
      { label: "Rings", href: "/categories/rings" },
      { label: "Earrings", href: "/categories/earrings" },
      { label: "Necklaces & Chokers", href: "/categories/necklaces" },
      { label: "Pendants", href: "/categories/pendants" },
      { label: "Bangles", href: "/categories/bangles" },
      { label: "Bracelets", href: "/categories/bracelets" },
      { label: "Mangalsutra", href: "/categories/mangalsutra" },
    ],
  },
  {
    id: "customer-care",
    title: "Customer Care",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "Track My Order", href: "/track-order" },
      { label: "My Account", href: "/account" },
      { label: "FAQs", href: "/faq" },
    ],
  },
  {
    id: "policies",
    title: "Policies",
    links: [
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Return & Refund", href: "/returns" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "GST Registration", href: "/licence.pdf", external: true },
    ],
  },
  {
    id: "about",
    title: "About",
    links: [{ label: "About Jewels Ecstasy", href: "/about" }],
  },
];

function FooterNavLink({ link, className }: { link: FooterLink; className: string }) {
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
        {link.label}
      </a>
    );
  }
  return (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  );
}

function SocialIcons({ contact }: { contact: StoreContact }) {
  if (contact.social.length === 0 && !contact.whatsappHref) return null;
  return (
    <div className="flex items-center gap-2 mt-4">
      {contact.social.map((link) => (
        <a
          key={link.key}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          className="w-7 h-7 rounded-full bg-[#EFA992] hover:bg-[#D16750] transition-colors flex items-center justify-center"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-white" aria-hidden="true">
            {SOCIAL_ICONS[link.key]}
          </svg>
        </a>
      ))}
      {contact.whatsappHref && (
        <a
          href={contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="w-7 h-7 rounded-full bg-[#EFA992] hover:bg-[#D16750] transition-colors flex items-center justify-center"
        >
          <MessageCircle className="w-3.5 h-3.5 text-white fill-current" />
        </a>
      )}
    </div>
  );
}

function HelpDesk({ contact, compact }: { contact: StoreContact; compact?: boolean }) {
  const accent = compact ? "text-[#841319]" : "text-[#D16750]";
  return (
    <div className={cn("space-y-1 leading-snug", compact ? "text-[11.5px]" : "text-[11px]", "text-[#554B46]")}>
      {contact.phone && (
        <p>
          Ph:{" "}
          <a href={contact.phoneHref} className={cn(accent, "hover:underline font-medium")}>
            {contact.phone}
          </a>
        </p>
      )}
      {contact.supportHours && <p className="text-[10.5px] text-[#756A63]">({contact.supportHours})</p>}
      <p className="pt-0.5">
        GSTIN: <span className={cn("font-mono font-semibold", accent)}>{GOVT_COMPLIANCE_DETAILS.gstin}</span>
      </p>
      {contact.email && (
        <p>
          Email:{" "}
          <a href={`mailto:${contact.email}`} className={cn(accent, "hover:underline font-medium break-all")}>
            {contact.email}
          </a>
        </p>
      )}
      <div className="pt-1">
        <GovtLicenseModal helpline={contact.phone} />
      </div>
    </div>
  );
}

export function JewelsEcstasyFooter({ locale, variant, templateType, contact, year }: JewelsEcstasyFooterProps) {
  const pathname = usePathname();
  const isFull = useMemo(() => {
    if (variant === "full") return true;
    if (variant === "compact") return false;
    if (templateType === "home") return true;
    if (templateType && templateType !== "home") return false;
    return isHomepagePath(pathname, locale);
  }, [variant, templateType, pathname, locale]);

  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const hasDirectContact = Boolean(contact.phone || contact.email);

  return (
    <footer className="w-full bg-[#FAF3EB] text-[#2F2926] font-sans border-t border-[#EBDACD] relative z-20">
      {/* A. Contact bar (home page) */}
      {isFull && hasDirectContact && (
        <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 border-b border-[#E8D4C4]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="max-w-md">
              <h3 className="text-[15px] sm:text-[16px] font-semibold text-[#251E1B] tracking-tight">
                Need help choosing?
              </h3>
              <p className="text-[11.5px] sm:text-[12px] text-[#635750] mt-0.5 leading-snug">
                Talk to us about any design, size or order — we&apos;re happy to help.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6 sm:gap-8">
              {contact.phone && (
                <a href={contact.phoneHref} className="flex items-center gap-2.5 text-[#251E1B] hover:text-[#D16750] transition-colors group">
                  <Phone className="w-4 h-4 text-[#D16750]" />
                  <span className="flex flex-col text-left leading-tight">
                    <span className="text-[11px] text-[#786B64]">Call Us</span>
                    <span className="text-[12.5px] font-medium tracking-tight">{contact.phone}</span>
                  </span>
                </a>
              )}
              {contact.email && (
                <a href={`mailto:${contact.email}`} className="flex items-center gap-2.5 text-[#251E1B] hover:text-[#D16750] transition-colors group">
                  <Mail className="w-4 h-4 text-[#D16750]" />
                  <span className="flex flex-col text-left leading-tight">
                    <span className="text-[11px] text-[#786B64]">Email Us</span>
                    <span className="text-[12.5px] font-medium tracking-tight break-all">{contact.email}</span>
                  </span>
                </a>
              )}
            </div>
          </div>
        </section>
      )}

      {/* B. Navigation: accordions on mobile, columns on desktop */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="lg:hidden border-t border-b border-[#E8D4C4] -mx-4 sm:mx-0">
          {NAV_COLUMNS.map((col) => {
            const isOpen = openAccordion === col.id;
            return (
              <div key={col.id} className="border-b border-[#E8D4C4] last:border-b-0">
                <button
                  type="button"
                  onClick={() => setOpenAccordion((prev) => (prev === col.id ? null : col.id))}
                  className="w-full py-3 px-4 flex items-center justify-between text-left text-[13.5px] font-medium text-[#1F1A17] hover:text-[#D16750] transition-colors focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span>{col.title}</span>
                  <ChevronDown className={cn("w-4 h-4 text-[#841319] transition-transform duration-200", isOpen ? "rotate-180" : "-rotate-90")} />
                </button>
                {isOpen && (
                  <ul className="pb-3 px-4 space-y-2 text-[12px] text-[#554B46] bg-[#FAF5EE]">
                    {col.links.map((link) => (
                      <li key={link.href + link.label}>
                        <FooterNavLink link={link} className="hover:text-[#D16750] transition-colors inline-block" />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>

        <div className="lg:hidden py-5 space-y-3 border-b border-[#E8D4C4]">
          <h4 className="text-[13.5px] font-semibold text-[#1F1A17]">Help Desk</h4>
          <HelpDesk contact={contact} compact />
          <Link
            href="/contact"
            className="block py-1.5 text-center text-[11.5px] font-medium text-[#841319] border border-[#841319] rounded hover:bg-[#841319] hover:text-white transition-colors"
          >
            Contact us
          </Link>
          <SocialIcons contact={contact} />
        </div>

        <div className="hidden lg:grid lg:grid-cols-5 gap-x-6 gap-y-8">
          {NAV_COLUMNS.map((col) => (
            <div key={col.id} className="flex flex-col">
              <h4 className="text-[13.5px] font-semibold text-[#1F1A17] tracking-tight mb-3">{col.title}</h4>
              <ul className="space-y-1.5 text-[11.5px] text-[#554B46]">
                {col.links.map((link) => (
                  <li key={link.href + link.label}>
                    <FooterNavLink link={link} className="hover:text-[#D16750] transition-colors duration-150 inline-block leading-snug" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="flex flex-col">
            <h4 className="text-[13.5px] font-semibold text-[#1F1A17] tracking-tight mb-3">Help Desk</h4>
            <HelpDesk contact={contact} />
            <Link
              href="/contact"
              className="mt-3.5 py-1 px-2.5 text-center text-[11px] font-medium text-[#D16750] border border-[#E0AFA0] rounded hover:bg-[#D16750] hover:text-white transition-all duration-150"
            >
              Contact us
            </Link>
            <SocialIcons contact={contact} />
          </div>
        </div>
      </section>

      {/* C.1 Statutory disclosure (Consumer Protection (E-Commerce) Rules) */}
      <section className="border-t border-[#E8D4C4] bg-[#FAF1E6] py-3 text-[#5A4E47]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
          <div className="space-y-0.5 text-[11px] leading-relaxed">
            <p className="font-medium text-[#251E1B]">
              <strong>Legal Entity:</strong> {GOVT_COMPLIANCE_DETAILS.legalName} ({GOVT_COMPLIANCE_DETAILS.constitution}) &bull;{" "}
              <strong>Trade Name:</strong> {GOVT_COMPLIANCE_DETAILS.tradeName} &bull; <strong>Platform:</strong>{" "}
              {GOVT_COMPLIANCE_DETAILS.additionalTradeNames}
            </p>
            <p className="text-[10.5px] text-[#73655C]">
              <strong>GSTIN:</strong> {GOVT_COMPLIANCE_DETAILS.gstin} &bull; <strong>Registered Address:</strong>{" "}
              {GOVT_COMPLIANCE_DETAILS.address.formatted} &bull; <strong>Grievance Officer:</strong>{" "}
              {GOVT_COMPLIANCE_DETAILS.grievanceOfficer.name} (
              <a href={`mailto:${GOVT_COMPLIANCE_DETAILS.grievanceOfficer.email}`} className="text-[#841319] underline">
                {GOVT_COMPLIANCE_DETAILS.grievanceOfficer.email}
              </a>
              )
            </p>
          </div>
          <div className="shrink-0">
            <GovtLicenseModal helpline={contact.phone}>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#FFFDF9] border border-[#D8C5A8] text-xs font-semibold text-[#61101E] shadow-2xs transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#008A12]" />
                <span>GST Registration</span>
              </button>
            </GovtLicenseModal>
          </div>
        </div>
      </section>

      {/* C.2 Copyright and the payment methods checkout really offers */}
      <section className="border-t border-b border-[#E8D4C4] bg-[#FAF3EB] py-3.5">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-[11px] text-[#635750] text-center md:text-left">
            © {year} Jewels Ecstasy. All rights reserved.
          </div>
          {contact.paymentMethods.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap justify-center">
              <span className="text-[10.5px] text-[#786B64] mr-1">We accept:</span>
              {contact.paymentMethods.map((method) => (
                <span
                  key={method}
                  className="inline-flex items-center h-6 px-2 bg-white border border-[#E5D7CB] rounded text-[10px] font-semibold text-[#3B302B] shadow-xs"
                >
                  {method}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* D. About the store (home page) — the store's own words, no third-party claims */}
      {isFull && (
        <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 text-[11px] sm:text-[11.5px] text-[#4F4744] leading-relaxed">
          <h4 className="text-[12.5px] sm:text-[13px] font-semibold text-[#251E1B] tracking-tight mb-1">
            Jewellery from Jewels Ecstasy
          </h4>
          <p className="max-w-4xl">
            Jewels Ecstasy offers gold and diamond jewellery for everyday wear and special occasions — rings, earrings,
            necklaces, pendants, bangles, bracelets, mangalsutras and jewellery sets. Browse the collection online and
            contact us with any question about a design, size or order.
          </p>
          {GOVT_COMPLIANCE_DETAILS.address.city && (
            <p className="mt-2 flex items-center gap-1.5 text-[#635750]">
              <MapPin className="w-3.5 h-3.5 text-[#D16750]" />
              {GOVT_COMPLIANCE_DETAILS.address.city}, {GOVT_COMPLIANCE_DETAILS.address.state}
            </p>
          )}
        </section>
      )}

      {/* Floating: back to top, and WhatsApp chat only when a real number is set */}
      <div className="fixed bottom-[4.5rem] right-3 sm:right-6 lg:bottom-6 lg:right-6 z-40 flex flex-col items-end gap-2.5">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#D14F36] hover:bg-[#B83E27] text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
        </button>
        {contact.whatsappHref && (
          <a
            href={contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white text-[#2B2320] border border-[#E8D4C4] pl-2 sm:pl-3.5 pr-2 py-1.5 rounded-full shadow-lg hover:shadow-xl transition-all"
          >
            <span className="hidden sm:inline text-[11.5px] font-medium leading-tight text-left">
              Chat with us <br />
              <span className="text-[10px] text-[#7A6E67]">on WhatsApp</span>
            </span>
            <span className="w-8 h-8 rounded-full bg-[#D14F36] text-white flex items-center justify-center shrink-0">
              <MessageCircle className="w-4 h-4 fill-current" />
            </span>
          </a>
        )}
      </div>
    </footer>
  );
}
