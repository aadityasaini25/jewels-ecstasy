import { getLocaleRouting } from "@/lib/i18n/locale-routing";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { PrivacyView } from "@/components/store/legal/privacy-view";
import { getStorefrontSettings } from "@/lib/storefront/storefront-settings";
import { getStoreContact } from "@/lib/storefront/store-contact";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata(): Promise<Metadata> {
  const { storeName } = await getStorefrontSettings();
  const name = storeName || "Jewels Ecstasy";
  return {
    title: `Privacy Policy | ${name}`,
    description:
      "We Jewels Ecstasy carry out business by online mode through our website, we respect your privacy and are commited to take reasonable precautions to protect your information and comply with our obligation related to policy.",
  };
}

export default async function PrivacyPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { storeDefault } = await getLocaleRouting();

  const { contentPages } = await getStorefrontSettings();
  if (contentPages.privacy && !contentPages.privacy.visible) {
    notFound();
  }

  return (
    <PrivacyView
      helpline={(await getStoreContact()).phone}
      locale={locale}
      storeDefault={storeDefault}
    />
  );
}
