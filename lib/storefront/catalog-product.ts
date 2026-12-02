import type { CatalogProduct } from "@/components/store/categories/jewelry-category-catalog";

/**
 * Turns a product document into the card the jewellery catalog grid renders
 * (/products, /search, /categories, /collections). Every value comes from the
 * product itself — the filter facets (purity, metal colour, style, occasion,
 * jewellery type) are read from the attributes the admin enters on the
 * product (e.g. "Purity: 18KT"). Nothing is guessed from the price or name,
 * so the filter counts describe the real catalogue.
 */

/** The fields toCatalogProduct reads; pass to `.select()`. */
export const CATALOG_PRODUCT_SELECT =
  "name slug price comparePrice images category attributes createdAt";

/**
 * Upper bound for one listing page. The catalog filters in the browser, so it
 * needs the whole (active) catalogue — not the first 60 products.
 */
export const CATALOG_PRODUCT_LIMIT = 1000;

/** Products created within this window carry the "New" badge. */
const NEW_BADGE_DAYS = 30;

type ProductAttribute = { name?: string; value?: string };

function formatInr(val: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(val);
}

/** The first non-empty value among attributes named (case-insensitively) `names`. */
function attributeValue(attributes: unknown, names: string[]): string {
  if (!Array.isArray(attributes)) return "";
  for (const name of names) {
    const hit = (attributes as ProductAttribute[]).find(
      (a) => a?.name?.trim().toLowerCase() === name.toLowerCase(),
    );
    const value = hit?.value?.trim();
    if (value) return value;
  }
  return "";
}

/** "18 KT", "18k", "18 Karat" → "18KT"; platinum 950 → "950". */
function normalizePurity(value: string): string {
  if (!value) return "";
  const karat = value.match(/\b(\d{2})\s*(?:k|kt|karat|carat)\b/i);
  if (karat) return `${karat[1]}KT`;
  if (/^\s*\d{2}\s*$/.test(value)) return `${value.trim()}KT`;
  if (/\b950\b/.test(value)) return "950";
  return value;
}

/** Map to the catalog's colour swatches (Yellow / Rose / White) when it names one. */
function normalizeMetalColour(value: string): string {
  if (/rose/i.test(value)) return "Rose";
  if (/white/i.test(value)) return "White";
  if (/yellow/i.test(value)) return "Yellow";
  return value;
}

/** Map to the catalog's occasion options when the value names one. */
function normalizeOccasion(value: string): string {
  if (/every\s*day|daily/i.test(value)) return "Everyday";
  if (/festive|festival/i.test(value)) return "Festive";
  if (/bridal|wedding/i.test(value)) return "Bridal & Wedding";
  if (/gift/i.test(value)) return "Gifting";
  return value;
}

/**
 * Jewellery type: an explicit "Jewellery Type" attribute, else the product's
 * own category or metal, else whether it carries diamond specifications.
 */
function jewelleryTypeOf(
  attributes: unknown,
  categorySlug: string,
  purity: string,
): string {
  const explicit = attributeValue(attributes, ["Jewellery Type", "Jewelry Type"]);
  if (explicit) return explicit;
  if (categorySlug.includes("diamond")) return "Diamond Jewellery";
  if (categorySlug.includes("platinum")) return "Platinum Jewellery";
  if (categorySlug.includes("gold")) return "Gold Jewellery";
  const metal = attributeValue(attributes, ["Metal", "Metal Type"]);
  if (/platinum/i.test(metal) || purity === "950") return "Platinum Jewellery";
  const hasDiamondSpecs =
    Array.isArray(attributes) &&
    (attributes as ProductAttribute[]).some((a) => /diamond/i.test(a?.name || ""));
  if (hasDiamondSpecs || /diamond/i.test(metal)) return "Diamond Jewellery";
  if (/gold/i.test(metal) || /KT$/.test(purity)) return "Gold Jewellery";
  return "";
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
/** `offer` is only shown when the store passes a real one. */
export function toCatalogProduct(p: any, offer?: string): CatalogProduct {
  const category = (p.category && typeof p.category === "object" ? p.category : {}) as {
    slug?: string;
    name?: string;
  };
  const categorySlug = category.slug || "jewellery";
  const first = p.images?.[0];
  const image = typeof first === "string" ? first : first?.url || "";
  const price = Number(p.price) || 0;
  // A strikethrough price only when the admin set a real, higher one.
  const comparePrice =
    typeof p.comparePrice === "number" && p.comparePrice > price
      ? p.comparePrice
      : undefined;
  const createdAt = p.createdAt ? new Date(p.createdAt).getTime() : 0;
  const isNew =
    createdAt > 0 && Date.now() - createdAt < NEW_BADGE_DAYS * 24 * 60 * 60 * 1000;

  const attrs = p.attributes;
  const purity = normalizePurity(
    attributeValue(attrs, ["Purity", "Gold Purity", "Metal Purity", "Karat", "Karatage"]),
  );

  return {
    id: String(p._id),
    name: p.name,
    slug: p.slug,
    href: `/products/${p.slug}`,
    price,
    priceFormatted: formatInr(price),
    comparePrice,
    comparePriceFormatted: comparePrice ? formatInr(comparePrice) : undefined,
    image,
    category: categorySlug,
    categoryName: category.name || "Jewellery",
    badge: isNew ? "New" : undefined,
    offer: offer || undefined,
    createdAt: createdAt || undefined,
    purity: purity || undefined,
    metal: attributeValue(attrs, ["Metal", "Metal Type"]) || undefined,
    metalColor:
      normalizeMetalColour(
        attributeValue(attrs, ["Metal Colour", "Metal Color", "Colour", "Color", "Gold Colour", "Gold Color"]),
      ) || undefined,
    jewelleryType: jewelleryTypeOf(attrs, categorySlug, purity) || undefined,
    style: attributeValue(attrs, ["Style", "Sub Product", "Design Style"]) || undefined,
    occasion: normalizeOccasion(attributeValue(attrs, ["Occasion"])) || undefined,
    gender: attributeValue(attrs, ["Gender"]) || undefined,
  };
}

/** Refinements that arrive in the URL from menu links (e.g. ?metal=rose-gold). */
export interface CatalogUrlFilters {
  style?: string;
  metal?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
  gender?: string;
  offers?: boolean;
}

/** Parse a listing page's search params into catalog refinements. */
export function parseCatalogUrlFilters(params: Record<string, string | string[] | undefined>): CatalogUrlFilters {
  const one = (k: string) => {
    const v = params[k];
    return typeof v === "string" ? v.trim() : Array.isArray(v) ? (v[0] || "").trim() : "";
  };
  const num = (k: string) => {
    const n = Number(one(k));
    return Number.isFinite(n) && n > 0 ? n : undefined;
  };
  return {
    style: one("style") || undefined,
    metal: one("metal") || undefined,
    minPrice: num("minPrice"),
    maxPrice: num("maxPrice"),
    sort: one("sort") || undefined,
    gender: one("gender") || undefined,
    offers: one("filter") === "offers" || one("offers") === "true" || undefined,
  };
}
