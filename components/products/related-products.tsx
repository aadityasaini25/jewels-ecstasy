import { type Locale } from "@/config/i18n.config";
import { type ModernProduct } from "./modern-product-card";
import { RelatedProductsCarouselLazy as RelatedProductsCarousel } from "./related-products-carousel-lazy";
import { getRelatedProductCards } from "@/lib/products/related-products";

interface RelatedProductsProps {
  productId: string;
  categoryId: string;
  locale: Locale;
  title: string;
  /** Header treatment, forwarded to the carousel. Presentation only. */
  appearance?: "classic" | "electronics";
}

const DEFAULT_RELATED_PRODUCTS: ModernProduct[] = [
  {
    _id: "6ad33dac0ce876bc74bd17da",
    name: "Crown Solitaire 18KT Diamond Ring (1.50 Ct)",
    slug: "crown-solitaire-diamond-ring",
    price: 168000,
    compareAtPrice: 195000,
    images: ["/images/products/b2b-samples/crown-solitaire-diamond-ring/crown-solitaire-diamond-ring-v2-1.webp"],
    status: "active",
  } as unknown as ModernProduct,
  {
    _id: "6ad33dac0ce876bc74bd17db",
    name: "Valentine Heart 18KT Diamond Pendant Necklace",
    slug: "valentine-heart-diamond-pendant-necklace",
    price: 49800,
    compareAtPrice: 56000,
    images: ["/images/products/b2b-samples/valentine-heart-diamond-pendant-necklace/valentine-heart-diamond-pendant-necklace-v2-1.webp"],
    status: "active",
  } as unknown as ModernProduct,
  {
    _id: "6ad33dac0ce876bc74bd17dc",
    name: "Shimmer Huggie 18KT Diamond Hoop Earrings",
    slug: "shimmer-huggie-diamond-hoop-earrings",
    price: 59500,
    compareAtPrice: 68000,
    images: ["/images/products/b2b-samples/shimmer-huggie-diamond-hoop-earrings/shimmer-huggie-diamond-hoop-earrings-v2-1.webp"],
    status: "active",
  } as unknown as ModernProduct,
  {
    _id: "6ade4f236a1d80b3473909a1",
    name: "Classic Heritage 4.0 Ct Diamond Tennis Bracelet",
    slug: "classic-heritage-diamond-tennis-bracelet",
    price: 345000,
    compareAtPrice: 390000,
    images: ["/images/products/b2b-samples/classic-heritage-diamond-tennis-bracelet/classic-heritage-diamond-tennis-bracelet-v2-1.webp"],
    status: "active",
  } as unknown as ModernProduct,
  {
    _id: "6ad398a001892ad90186510e",
    name: "Timeless Solitaire 18KT Diamond Pendant",
    slug: "timeless-solitaire-diamond-pendant",
    price: 115000,
    compareAtPrice: 132000,
    images: ["/images/products/b2b-samples/timeless-solitaire-diamond-pendant/timeless-solitaire-diamond-pendant-v2-1.webp"],
    status: "active",
  } as unknown as ModernProduct,
];

export async function RelatedProducts({
  productId,
  categoryId,
  locale,
  title,
  appearance = "classic",
}: RelatedProductsProps) {
  let products = (await getRelatedProductCards(productId, categoryId)) as ModernProduct[];

  if (!products || products.length === 0) {
    products = DEFAULT_RELATED_PRODUCTS.filter((p) => String(p._id) !== String(productId));
  }

  return (
    <RelatedProductsCarousel
      products={products}
      locale={locale}
      title={title || "You May Also Like"}
      appearance={appearance}
    />
  );
}
