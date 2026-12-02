import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { type Locale } from "@/config/i18n.config";
import { connectDB } from "@/lib/db";
import { Category } from "@/models/category.model";
import { Product } from "@/models/product.model";
import {
  JewelryCategoryCatalog,
  type CatalogCategory,
  type CatalogProduct,
} from "@/components/store/categories/jewelry-category-catalog";
import {
  CATALOG_PRODUCT_LIMIT,
  CATALOG_PRODUCT_SELECT,
  parseCatalogUrlFilters,
  toCatalogProduct,
} from "@/lib/storefront/catalog-product";

interface PageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const search = await searchParams;
  const q =
    typeof search.q === "string"
      ? search.q
      : typeof search.query === "string"
        ? search.query
        : typeof search.search === "string"
          ? search.search
          : "";

  return {
    title: q ? `Search Results for "${q}" | Jewels Ecstasy` : "Search Jewellery | Jewels Ecstasy",
    description: "Search gold, diamond, and silver jewellery collections at Jewels Ecstasy.",
  };
}

export default async function SearchPage({
  params,
  searchParams,
}: PageProps) {
  const { locale } = await params;
  const search = await searchParams;
  setRequestLocale(locale);

  const searchQuery =
    typeof search.q === "string"
      ? search.q
      : typeof search.query === "string"
        ? search.query
        : typeof search.search === "string"
          ? search.search
          : "";

  let dbCategories: CatalogCategory[] = [];
  let dbProducts: CatalogProduct[] = [];

  try {
    await connectDB();

    const categoriesDocs = await Category.find()
      .select("name slug image")
      .lean();

    if (categoriesDocs && categoriesDocs.length > 0) {
      dbCategories = categoriesDocs.map((c: any) => ({
        id: c._id.toString(),
        name: c.name,
        slug: c.slug,
        image: c.image || "",
      }));
    }

    const productDocs = await Product.find({ status: "active" })
      .select(CATALOG_PRODUCT_SELECT)
      .populate("category", "name slug")
      .sort({ createdAt: -1 })
      .limit(CATALOG_PRODUCT_LIMIT)
      .lean();

    if (productDocs && productDocs.length > 0) {
      dbProducts = productDocs.map((p: any) => toCatalogProduct(p));
    }
  } catch (error) {
    console.error("Failed to load search results for catalog:", error);
  }

  return (
    <JewelryCategoryCatalog
      key={JSON.stringify(search)}
      urlFilters={parseCatalogUrlFilters(search)}
      locale={locale as Locale}
      initialCategories={dbCategories.length > 0 ? dbCategories : undefined}
      initialProducts={dbProducts.length > 0 ? dbProducts : undefined}
      initialSearchQuery={searchQuery}
      title={searchQuery ? `Search Results for "${searchQuery}"` : "Search Designs"}
    />
  );
}
