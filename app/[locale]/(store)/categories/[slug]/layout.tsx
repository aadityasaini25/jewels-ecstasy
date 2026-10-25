import { getStorefrontCategoryBySlug } from "@/lib/storefront/storefront-categories";
import { storefrontResourceGate } from "@/lib/storefront/resource-gate";

const KNOWN_REVISED_SLUGS = new Set([
  "rings",
  "necklaces",
  "earrings",
  "bracelets",
  "pendants",
  "mangalsutra",
  "mangalsutras",
]);

async function checkCategoryShown(slug: string) {
  if (KNOWN_REVISED_SLUGS.has(slug.toLowerCase())) {
    return true;
  }
  return getStorefrontCategoryBySlug(slug);
}

// A category the storefront does not show answers 404 before the page streams.
export default storefrontResourceGate(checkCategoryShown);

