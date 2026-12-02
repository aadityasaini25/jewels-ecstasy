import { notFound } from "next/navigation";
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
import { buildConditionQueryAsync } from "@/lib/catalog/collections";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export const dynamic = "force-dynamic";

export default async function CollectionDetailPage({
  params,
  searchParams,
}: PageProps) {
  const { locale, slug } = await params;
  const search = await searchParams;
  setRequestLocale(locale);

  let collectionTitle = "Collection";
  let dbCategories: CatalogCategory[] = [];
  let dbProducts: CatalogProduct[] = [];
  let missing = false;

  try {
    await connectDB();

    // Only a published collection, and only ITS products: the listed ones for a
    // manual collection, the rule matches for an automated one.
    const collectionDoc = (await Collection.findOne({
      $or: [{ slug }, { handle: slug }],
      status: "active",
    }).lean()) as any;

    if (!collectionDoc) {
      missing = true;
    } else {
      collectionTitle = collectionDoc.title || "Collection";

      const categoriesDocs = await Category.find().select("name slug image").lean();
      dbCategories = (categoriesDocs || []).map((c: any) => ({
        id: c._id.toString(),
        name: c.name,
        slug: c.slug,
        image: c.image || "",
      }));

      const membership =
        collectionDoc.collectionType === "manual"
          ? { _id: { $in: collectionDoc.products || [] } }
          : await buildConditionQueryAsync(collectionDoc.conditions, collectionDoc.conditionMatch);

      const productDocs = await Product.find({ ...membership, status: "active" })
        .select(CATALOG_PRODUCT_SELECT)
        .populate("category", "name slug")
        .sort({ createdAt: -1 })
        .limit(CATALOG_PRODUCT_LIMIT)
        .lean();
      dbProducts = productDocs.map((p: any) => toCatalogProduct(p));
    }
  } catch (error) {
    console.error("Failed to load collection products for catalog:", error);
  }

  if (missing) notFound();

  return (
    <JewelryCategoryCatalog
      key={JSON.stringify(search)}
      urlFilters={parseCatalogUrlFilters(search)}
      locale={locale as Locale}
      initialCategories={dbCategories.length > 0 ? dbCategories : undefined}
      initialProducts={dbProducts.length > 0 ? dbProducts : undefined}
      activeCategorySlug="all"
      title={collectionTitle}
    />
  );
}
