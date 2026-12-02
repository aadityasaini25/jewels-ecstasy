import { getLocaleRouting } from "@/lib/i18n/locale-routing";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { TermsView } from "@/components/store/legal/terms-view";
import { getStorefrontSettings } from "@/lib/storefront/storefront-settings";
import { getStoreContact } from "@/lib/storefront/store-contact";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata(): Promise<Metadata> {
  const { storeName } = await getStorefrontSettings();
  const name = storeName || "Jewels Ecstasy";
  return {
    title: `Terms & Conditions | ${name}`,
    description:
      "This website jewelsecstasy.com is owned and operated by Keshav Gold, having its registered place of business at S.N. 1546, Chavdi Chawk, Kukdel, Shahada, Nandurbar, 425409.",
  };
}

export default async function TermsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { storeDefault } = await getLocaleRouting();

  const { contentPages } = await getStorefrontSettings();
  if (contentPages.terms && !contentPages.terms.visible) {
    notFound();
  }

  return (
    <TermsView
      helpline={(await getStoreContact()).phone}
      locale={locale}
      storeDefault={storeDefault}
    />
  );
}
