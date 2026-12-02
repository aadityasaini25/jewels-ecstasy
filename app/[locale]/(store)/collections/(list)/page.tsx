import { setRequestLocale } from "next-intl/server";
import { type Locale } from "@/config/i18n.config";
import { connectDB } from "@/lib/db";
import { Category } from "@/models/category.model";
import { Product } from "@/models/product.model";
import { Collection } from "@/models/collection.model";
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

export default async function CollectionsPage({
  params,
  searchParams,
}: PageProps) {
  const { locale } = await params;
  const search = await searchParams;
  setRequestLocale(locale);

  let dbCategories: CatalogCategory[] = [];
  let dbProducts: CatalogProduct[] = [];

  try {
    await connectDB();

    const collectionsDocs = await Collection.find()
      .select("title slug image")
      .lean();

    if (collectionsDocs && collectionsDocs.length > 0) {
      dbCategories = collectionsDocs.map((c: any) => ({
        id: c._id.toString(),
        name: c.title,
        slug: c.slug,
        image: c.image?.url || "",
      }));
    } else {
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
    console.error("Failed to load collections for catalog:", error);
  }

  return (
    <JewelryCategoryCatalog
      key={JSON.stringify(search)}
      urlFilters={parseCatalogUrlFilters(search)}
      locale={locale as Locale}
      initialCategories={dbCategories.length > 0 ? dbCategories : undefined}
      initialProducts={dbProducts.length > 0 ? dbProducts : undefined}
      title="All Collections"
    />
  );
}
