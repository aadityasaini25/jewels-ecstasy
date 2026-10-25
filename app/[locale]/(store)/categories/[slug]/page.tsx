import { getLocaleRouting } from "@/lib/i18n/locale-routing";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { appConfig } from "@/config/app.config";
import { type Locale } from "@/config/i18n.config";
import { connectDB } from "@/lib/db";
import { Category } from "@/models/category.model";
import { Product } from "@/models/product.model";
import {
  buildStorefrontAlternates,
  buildStorefrontUrl,
  getStorefrontIcons,
  getStorefrontMetadataSettings,
  normalizeMetadataText,
  truncateMetadataText,
} from "@/lib/storefront/storefront-metadata";
import { getStorefrontCategoryBySlug } from "@/lib/storefront/storefront-categories";
import {
  JoyalukkasCategoryCatalog,
  type CatalogCategory,
  type CatalogProduct,
} from "@/components/store/categories/joyalukkas-category-catalog";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export const dynamic = "force-dynamic";

function formatInr(val: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(val);
}

const KNOWN_CATEGORIES: Record<string, { name: string; description: string }> = {
  mangalsutra: { name: "Mangalsutras", description: "Exquisite Gold & Diamond Mangalsutras" },
  mangalsutras: { name: "Mangalsutras", description: "Exquisite Gold & Diamond Mangalsutras" },
  rings: { name: "Rings", description: "Exquisite Gold, Diamond & Platinum Rings" },
  necklaces: { name: "Necklaces", description: "Exquisite Gold & Diamond Necklaces" },
  earrings: { name: "Earrings", description: "Exquisite Gold & Diamond Earrings" },
  bracelets: { name: "Bracelets", description: "Exquisite Gold & Diamond Tennis & Fashion Bracelets" },
  pendants: { name: "Pendants", description: "Exquisite Solitaire, Religious & Initial Pendants" },
};

async function getCategory(slug: string) {
  const s = slug === "mangalsutras" ? "mangalsutra" : slug;
  return getStorefrontCategoryBySlug(s);
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const lookupSlug = slug === "mangalsutras" ? "mangalsutra" : slug;
  const [category, storeMetadata] = await Promise.all([
    getCategory(lookupSlug),
    getStorefrontMetadataSettings(),
  ]);

  const known = KNOWN_CATEGORIES[slug.toLowerCase()];
  if (!category && !known) return {};

  const cat = category || {
    name: known.name,
    slug,
    description: known.description,
    seo: { pageTitle: known.name, metaDescription: known.description, tags: [] },
    image: `/images/categories/${slug}.jpg`,
    icon: null,
  };

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const page = `/categories/${slug}`;
  const title =
    normalizeMetadataText(cat.seo?.pageTitle || cat.name) ||
    storeMetadata.storeName;
  const description =
    truncateMetadataText(
      normalizeMetadataText(
        cat.seo?.metaDescription ||
          cat.description ||
          storeMetadata.seo.metaDescription ||
          storeMetadata.storeDescription ||
          appConfig.description,
      ),
      160,
    ) || appConfig.description;
  const keywords =
    Array.isArray(cat.seo?.tags) && cat.seo.tags.length > 0
      ? cat.seo.tags
      : storeMetadata.seo.metaKeywords;

  const images = cat.image
    ? [cat.image]
    : cat.icon
      ? [cat.icon]
      : storeMetadata.seo.ogImage
        ? [storeMetadata.seo.ogImage]
        : [];

  return {
    title,
    description,
    keywords,
    authors: [{ name: storeMetadata.storeName }],
    creator: storeMetadata.storeName,
    publisher: storeMetadata.storeName,
    metadataBase: new URL(baseUrl),
    alternates: await buildStorefrontAlternates({ locale, page }),
    openGraph: {
      title,
      description,
      url: await buildStorefrontUrl(locale, page),
      siteName: storeMetadata.storeName,
      images:
        images.length > 0
          ? images.map((url) => ({ url, width: 1200, height: 630, alt: title }))
          : undefined,
      locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.length > 0 ? images : undefined,
    },
    robots: { index: true, follow: true },
    icons: getStorefrontIcons(storeMetadata),
  };
}

export default async function CategoryDetailPage({
  params,
}: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  let dbCategories: CatalogCategory[] = [];
  let dbProducts: CatalogProduct[] = [];
  let categoryDoc: any = null;

  try {
    await connectDB();

    const lookupSlug = slug === "mangalsutras" ? "mangalsutra" : slug;
    const [fetchedCategoryDoc, allCatsDocs] = await Promise.all([
      Category.findOne({ $or: [{ slug }, { slug: lookupSlug }] }).lean(),
      Category.find().select("name slug image").lean(),
    ]);
    categoryDoc = fetchedCategoryDoc;

    if (!categoryDoc && !KNOWN_CATEGORIES[slug.toLowerCase()]) {
      notFound();
    }

    if (allCatsDocs && allCatsDocs.length > 0) {
      dbCategories = allCatsDocs.map((c: any) => ({
        id: c._id.toString(),
        name: c.name,
        slug: c.slug,
        image: c.image || `/images/categories/${c.slug}.jpg`,
      }));
    }

    const productDocs = await Product.find({ status: "active" })
      .select("name slug price comparePrice images category style purity metal")
      .populate("category", "name slug")
      .limit(60)
      .lean();

    if (productDocs && productDocs.length > 0) {
      dbProducts = productDocs.map((p: any) => {
        const catObj = p.category as any;
        const categorySlug = catObj?.slug || "jewellery";
        const categoryName = catObj?.name || "Jewellery";
        const primaryImage =
          p.images?.[0]?.url ||
          (typeof p.images?.[0] === "string" ? p.images[0] : null) ||
          "/images/products/loved-cluster-gold-diamond-ring-v2.jpg";

        const isExpress = (p.price || 0) % 2 === 0;
        const badge = isExpress ? "Express Delivery" : "New";

        return {
          id: p._id.toString(),
          name: p.name,
          slug: p.slug,
          href: `/products/${p.slug}`,
          price: p.price,
          priceFormatted: formatInr(p.price),
          comparePrice: p.comparePrice || Math.round(p.price * 1.12),
          comparePriceFormatted: formatInr(
            p.comparePrice || Math.round(p.price * 1.12),
          ),
          image: primaryImage,
          category: categorySlug,
          categoryName,
          badge,
          offer: "50% Off on Making Value",
          purity: p.purity || (p.price > 80000 ? "18KT" : "22KT"),
          metal: p.metal || (p.name.toLowerCase().includes("diamond") ? "Diamond" : "Gold"),
          style: p.style || "Dailywear",
        };
      });
    }
  } catch (error) {
    console.error("Failed to load category products:", error);
  }

  const effectiveTitle =
    categoryDoc?.name ||
    KNOWN_CATEGORIES[slug.toLowerCase()]?.name ||
    "Jewellery";

  return (
    <JoyalukkasCategoryCatalog
      locale={locale as Locale}
      initialCategories={dbCategories.length > 0 ? dbCategories : undefined}
      initialProducts={dbProducts.length > 0 ? dbProducts : undefined}
      activeCategorySlug={slug}
      title={effectiveTitle}
    />
  );
}
