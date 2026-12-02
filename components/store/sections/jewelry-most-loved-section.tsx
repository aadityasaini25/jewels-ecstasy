import { getStorefrontProductCards } from "@/lib/products/storefront-product-cards";
import { JewelryMostLoved, type LovedProductItem } from "./jewelry-most-loved";

const MOST_LOVED_LIMIT = 10;

function formatInr(val: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(val);
}

/** Which filter pill a product falls under, from its category; none → "All" only. */
function categoryKeyOf(category: unknown): LovedProductItem["category"] {
  const c = (category && typeof category === "object" ? category : {}) as {
    slug?: string;
    name?: string;
  };
  const text = `${c.slug || ""} ${c.name || ""}`.toLowerCase();
  // Earrings before rings: "earrings" contains "ring".
  if (/earring|jhumka|chandbali|stud|hoop/.test(text)) return "earrings";
  if (/\bring/.test(text)) return "rings";
  if (/necklace|choker/.test(text)) return "necklaces";
  if (/bracelet|bangle/.test(text)) return "bracelets";
  if (/pendant/.test(text)) return "pendants";
  return undefined;
}

/**
 * "Our Most Loved Designs" from the live catalogue: the products the admin
 * marks Featured, or the newest products when none are featured. Renders
 * nothing when the store has no products, never hardcoded demo items.
 */
export async function JewelryMostLovedSection({
  title,
  subtitle,
}: {
  title?: string;
  subtitle?: string;
}) {
  let products: LovedProductItem[] = [];

  try {
    let cards = await getStorefrontProductCards({
      featured: true,
      limit: MOST_LOVED_LIMIT,
      sortBy: "createdAt",
      sortOrder: "desc",
    });
    if (cards.length === 0) {
      cards = await getStorefrontProductCards({
        limit: MOST_LOVED_LIMIT,
        sortBy: "createdAt",
        sortOrder: "desc",
      });
    }

    products = cards.map((p) => {
      const first = (p.images as unknown[] | undefined)?.[0];
      const image =
        typeof first === "string"
          ? first
          : (first as { url?: string } | undefined)?.url || "";
      return {
        id: String(p._id),
        name: p.name,
        slug: p.slug,
        price: p.price,
        priceFormatted: formatInr(p.price || 0),
        category: categoryKeyOf(p.category),
        image,
      };
    });
  } catch {
    // Fall through: no products → the section hides.
  }

  if (products.length === 0) return null;

  return <JewelryMostLoved title={title} subtitle={subtitle} products={products} />;
}
