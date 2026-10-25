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

const DEFAULT_RELATED_BANGLES: ModernProduct[] = [
  {
    _id: "rec-bangle-1",
    name: "Splendour Floral Yellow Diamond Bangle",
    slug: "splendour-floral-yellow-diamond-bangle",
    price: 308383,
    images: ["/images/products/refined-bangle/rec-1.png"],
    status: "active",
  } as unknown as ModernProduct,
  {
    _id: "rec-bangle-2",
    name: "Brilliance Geometric Yellow Diamond Bangle",
    slug: "brilliance-geometric-yellow-diamond-bangle",
    price: 309512,
    images: ["/images/products/refined-bangle/rec-2.png"],
    status: "active",
  } as unknown as ModernProduct,
  {
    _id: "rec-bangle-3",
    name: "Classic Diamond Bangle Set of 2",
    slug: "classic-diamond-bangle-set-of-2",
    price: 498617,
    images: ["/images/products/refined-bangle/rec-3.png"],
    status: "active",
  } as unknown as ModernProduct,
  {
    _id: "rec-bangle-4",
    name: "Exquisite Filigree Diamond Astra Bangle Set of 2",
    slug: "exquisite-filigree-diamond-astra-bangle-set-of-2",
    price: 524088,
    images: ["/images/products/refined-bangle/rec-4.png"],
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
    products = DEFAULT_RELATED_BANGLES;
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
