import React from "react";
import { cn } from "@/lib/utils";
import { getStoreContact } from "@/lib/storefront/store-contact";
import { getStorefrontSettings } from "@/lib/storefront/storefront-settings";

interface TrustItem {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}

const iconClass = "w-[23px] h-[23px] sm:w-[25px] sm:h-[25px] text-[#D84255]";
const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.4",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: iconClass,
  "aria-hidden": true,
};

const ICONS = {
  secure: (
    <svg {...svgProps}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  cod: (
    <svg {...svgProps}>
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M6 12h.01M18 12h.01" />
    </svg>
  ),
  returns: (
    <svg {...svgProps}>
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <polyline points="21 3 21 8 16 8" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <polyline points="3 21 3 16 8 16" />
    </svg>
  ),
  online: (
    <svg {...svgProps}>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
    </svg>
  ),
  support: (
    <svg {...svgProps}>
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
    </svg>
  ),
};

/**
 * Home-page trust bar. Every item is something the store really offers,
 * read from Admin → Settings (payments, returns, contact) — no fixed
 * promises such as "free shipping" or "lifetime service" that the settings
 * don't back up.
 */
export async function JewelryTrustBar({ className }: { className?: string }) {
  const [contact, storefront] = await Promise.all([getStoreContact(), getStorefrontSettings()]);

  const items: TrustItem[] = [
    { id: "secure", title: "Secure Checkout", subtitle: "Your details are protected", icon: ICONS.secure },
  ];
  const online = contact.paymentMethods.filter((m) => m !== "Cash on Delivery");
  if (online.length > 0) {
    items.push({ id: "online", title: "Pay Online", subtitle: online.join(" · "), icon: ICONS.online });
  }
  if (contact.paymentMethods.includes("Cash on Delivery")) {
    items.push({ id: "cod", title: "Cash on Delivery", subtitle: "Pay when your order arrives", icon: ICONS.cod });
  }
  const windowDays = storefront.returnWindowDays;
  if (typeof windowDays === "number" && windowDays > 0) {
    items.push({
      id: "returns",
      title: `${windowDays}-Day Returns`,
      subtitle: "As per our return policy",
      icon: ICONS.returns,
    });
  }
  if (contact.phone || contact.email) {
    items.push({ id: "support", title: "Customer Support", subtitle: "Call or email us anytime", icon: ICONS.support });
  }

  return (
    <section
      className={cn("relative w-full bg-[#FCF9F5] border-y border-[#F5D2C2]/60 select-none", className)}
      aria-label="Shopping with Jewels Ecstasy"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div
          className={cn(
            "grid grid-cols-2",
            items.length >= 5 ? "md:grid-cols-5" : items.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3",
          )}
        >
          {items.map((item, index) => (
            <div
              key={item.id}
              className={cn(
                "flex flex-col items-center justify-center text-center px-2 py-3.5 sm:py-4 border-[#F5D2C2] md:border-b-0",
                index < items.length - 1 && "md:border-r",
                // An odd last item spans the mobile row so the grid stays even.
                items.length % 2 === 1 && index === items.length - 1 ? "col-span-2 md:col-span-1" : "border-b",
                index % 2 === 0 && !(items.length % 2 === 1 && index === items.length - 1) && "border-r",
              )}
            >
              <div className="mb-1">{item.icon}</div>
              <h3
                className="font-serif text-[12.5px] sm:text-[13.5px] text-[#221610] font-normal leading-tight tracking-[0.01em]"
                style={{ fontFamily: '"Playfair Display", "Cormorant Garamond", Georgia, serif' }}
              >
                {item.title}
              </h3>
              <p className="font-sans text-[10px] sm:text-[11px] text-[#73635A] font-normal mt-0.5 leading-tight">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
