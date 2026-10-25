import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { type Locale } from "@/config/i18n.config";
import { connectDB } from "@/lib/db";
import { Category } from "@/models/category.model";
import { Product } from "@/models/product.model";
import {
  JoyalukkasCategoryCatalog,
  type CatalogCategory,
  type CatalogProduct,
} from "@/components/store/categories/joyalukkas-category-catalog";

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

function formatInr(val: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(val);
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
        image: c.image || `/images/categories/${c.slug}.jpg`,
      }));
    }

    // 2. Fetch active products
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

        const badge = (p.price || 0) % 3 === 0 ? "Best Seller" : "+ Try-On";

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
    console.error("Failed to load products for catalog:", error);
  }

  return (
    <JoyalukkasCategoryCatalog
      locale={locale as Locale}
      initialCategories={dbCategories.length > 0 ? dbCategories : undefined}
      initialProducts={dbProducts.length > 0 ? dbProducts : undefined}
      activeCategorySlug={activeCategory}
      initialSearchQuery={searchQuery}
    />
  );
}
