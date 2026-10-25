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

async function getCategory(slug: string) {
  return getStorefrontCategoryBySlug(slug);
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const [category, storeMetadata] = await Promise.all([
    getCategory(slug),
    getStorefrontMetadataSettings(),
  ]);

  if (!category) return {};

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const page = `/categories/${slug}`;
  const title =
    normalizeMetadataText(category.seo?.pageTitle || category.name) ||
    storeMetadata.storeName;
  const description =
    truncateMetadataText(
      normalizeMetadataText(
        category.seo?.metaDescription ||
          category.description ||
          storeMetadata.seo.metaDescription ||
          storeMetadata.storeDescription ||
          appConfig.description,
      ),
      160,
    ) || appConfig.description;
  const keywords =
    Array.isArray(category.seo?.tags) && category.seo.tags.length > 0
      ? category.seo.tags
      : storeMetadata.seo.metaKeywords;

  const images = category.image
    ? [category.image]
    : category.icon
      ? [category.icon]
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

  try {
    await connectDB();

    const [categoryDoc, allCatsDocs] = await Promise.all([
      Category.findOne({ slug }).lean(),
      Category.find().select("name slug image").lean(),
    ]);

    if (!categoryDoc) {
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
      .select("name slug price comparePrice images category")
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
          purity: p.price > 80000 ? "18KT" : "22KT",
          metal: p.name.toLowerCase().includes("diamond") ? "Diamond" : "Gold",
        };
      });
    }
  } catch (error) {
    console.error("Failed to load category products:", error);
  }

  return (
    <JoyalukkasCategoryCatalog
      locale={locale as Locale}
      initialCategories={dbCategories.length > 0 ? dbCategories : undefined}
      initialProducts={dbProducts.length > 0 ? dbProducts : undefined}
      activeCategorySlug={slug}
    />
  );
}
