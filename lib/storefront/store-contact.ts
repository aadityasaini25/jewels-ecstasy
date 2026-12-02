import "server-only";

import { unstable_cache } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache-invalidation";
import { getStorefrontSettings } from "@/lib/storefront/storefront-settings";
import { resolveCheckoutGatewayReadiness } from "@/lib/payments/checkout-gateways";
import { connectDB } from "@/lib/db";
import { getSettingsLean } from "@/models/settings.model";

/**
 * The store's own contact details and payment methods, read from Admin →
 * Settings, for the custom header, footer, legal pages and contact page.
 *
 * One source of truth: nothing here is hard-coded. A detail the admin has not
 * filled in is returned empty, and the UI hides it — never a placeholder
 * number or someone else's address.
 */
export interface StoreSocialLink {
  key: "facebook" | "instagram" | "youtube" | "twitter" | "linkedin";
  label: string;
  href: string;
}

export interface StoreContact {
  storeName: string;
  /** As the admin typed it, for display. "" when unset. */
  phone: string;
  /** `tel:` link, or "" when no phone is set. */
  phoneHref: string;
  /** WhatsApp chat link built from the phone number, or "". */
  whatsappHref: string;
  email: string;
  address: string;
  supportHours: string;
  social: StoreSocialLink[];
  /** Customer-facing names of the payment methods checkout really offers. */
  paymentMethods: string[];
}

/** Digits for tel:/wa.me. A 10-digit Indian mobile gets the 91 country code. */
function phoneDigits(phone: string): string {
  const digits = phone.replace(/[^\d]/g, "");
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 11 && digits.startsWith("0")) return `91${digits.slice(1)}`;
  return digits;
}

const PAYMENT_LABELS: Partial<Record<string, string>> = {
  razorpay: "UPI, Cards & Net Banking",
  stripe: "Credit & Debit Cards",
  paypal: "PayPal",
};

const loadStoreContact = unstable_cache(
  async (): Promise<StoreContact> => {
    await connectDB();
    const [storefront, settings] = await Promise.all([
      getStorefrontSettings(),
      getSettingsLean(),
    ]);

    const phone = storefront.storePhone || "";
    const digits = phone ? phoneDigits(phone) : "";
    const footerSocial = storefront.footerSettings?.social?.links ?? {};
    const pick = (...values: Array<string | undefined | null>) =>
      values.map((v) => (v || "").trim()).find((v) => /^https?:\/\//i.test(v)) || "";

    const social: StoreSocialLink[] = (
      [
        { key: "facebook", label: "Facebook", href: pick(storefront.social?.facebookUrl, footerSocial.facebookUrl) },
        { key: "instagram", label: "Instagram", href: pick(storefront.social?.instagramUrl, footerSocial.instagramUrl) },
        { key: "youtube", label: "YouTube", href: pick(storefront.social?.youtubeUrl, footerSocial.youtubeUrl) },
        { key: "twitter", label: "X (Twitter)", href: pick(storefront.social?.twitterUrl, footerSocial.twitterUrl) },
        { key: "linkedin", label: "LinkedIn", href: pick(storefront.social?.linkedinUrl, footerSocial.linkedinUrl) },
      ] as StoreSocialLink[]
    ).filter((link) => link.href);

    // Only what checkout will actually offer: switched on AND ready.
    const payment = (settings.payment ?? {}) as unknown as Record<string, { enabled?: boolean } | undefined>;
    const readiness = resolveCheckoutGatewayReadiness(settings);
    const paymentMethods: string[] = [];
    for (const [gateway, label] of Object.entries(PAYMENT_LABELS)) {
      if (payment[gateway]?.enabled && readiness[gateway as keyof typeof readiness]?.ready && label) {
        paymentMethods.push(label);
      }
    }
    if (payment.cod?.enabled) paymentMethods.push("Cash on Delivery");

    return {
      storeName: storefront.storeName,
      phone,
      phoneHref: digits ? `tel:+${digits}` : "",
      whatsappHref: digits ? `https://wa.me/${digits}` : "",
      email: storefront.storeEmail || "",
      address: storefront.storeAddress || "",
      supportHours: storefront.contentPages?.contact?.supportHours?.trim() || "",
      social,
      paymentMethods,
    };
  },
  ["store-contact"],
  { revalidate: 300, tags: [CACHE_TAGS.settings] },
);

export function getStoreContact(): Promise<StoreContact> {
  return loadStoreContact();
}
