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
    typeof search.search === "string"
      ? search.search
      : typeof search.q === "string"
        ? search.q
        : typeof search.query === "string"
          ? search.query
          : "";

  return {
    title: q ? `Search Results for "${q}" | Jewels Ecstasy` : "Shop Jewellery Designs | Jewels Ecstasy",
    description: "Explore our collection of authentic gold, diamond, and platinum jewellery designs with easy gold schemes and express delivery.",
  };
}

export default async function ProductsPage({
  params,
  searchParams,
}: PageProps) {
  const { locale } = await params;
  const search = await searchParams;
  setRequestLocale(locale);

  const activeCategory =
    typeof search.category === "string"
      ? search.category
      : typeof search.c === "string"
        ? search.c
        : "all";

  const searchQuery =
    typeof search.search === "string"
      ? search.search
      : typeof search.q === "string"
        ? search.q
        : typeof search.query === "string"
          ? search.query
          : "";

  let dbCategories: CatalogCategory[] = [];
  let dbProducts: CatalogProduct[] = [];

  try {
    await connectDB();

    // 1. Fetch categories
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

    // 2. Fetch active products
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
    console.error("Failed to load products for catalog:", error);
  }

  return (
    <JewelryCategoryCatalog
      key={JSON.stringify(search)}
      urlFilters={parseCatalogUrlFilters(search)}
      locale={locale as Locale}
      initialCategories={dbCategories.length > 0 ? dbCategories : undefined}
      initialProducts={dbProducts.length > 0 ? dbProducts : undefined}
      activeCategorySlug={activeCategory}
      initialSearchQuery={searchQuery}
    />
  );
}
