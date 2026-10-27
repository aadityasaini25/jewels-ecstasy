import { getLocaleRouting } from "@/lib/i18n/locale-routing";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { DisclaimerView } from "@/components/store/legal/disclaimer-view";
import { getStorefrontSettings } from "@/lib/storefront/storefront-settings";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata(): Promise<Metadata> {
  const { storeName } = await getStorefrontSettings();
  const name = storeName || "Jewels Ecstasy";
  return {
    title: `Disclaimer | ${name}`,
    description:
      "The website owner or third party or content provider is not responsible for any loss, damage, liability, expense, personal injury or of any nature what so ever suffered directly or indirectly by you or third party while or after using or accessing this website or information contained in this website.",
  };
}

export default async function DisclaimerPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { storeDefault } = await getLocaleRouting();

  return (
    <DisclaimerView
      locale={locale}
      storeDefault={storeDefault}
    />
  );
}
