import {
  getStorefrontProductCards,
  type StorefrontProductCard,
} from "@/lib/products/storefront-product-cards";

const RELATED_PRODUCTS_LIMIT = 12;

/**
 * What a product page suggests next to a product: the newest other products
 * of its category. None for a product without a category. The web's related
 * rail and the app's product page both read it here.
 */
export async function getRelatedProductCards(
  productId: string,
  categoryId: string | undefined,
): Promise<StorefrontProductCard[]> {
  const sameCategory = categoryId
    ? await getStorefrontProductCards({
        categoryIds: [categoryId],
        excludeIds: [productId],
        limit: RELATED_PRODUCTS_LIMIT,
        sortBy: "createdAt",
        sortOrder: "desc",
      })
    : [];

  if (sameCategory.length >= 4) {
    return sameCategory.slice(0, RELATED_PRODUCTS_LIMIT);
  }

  const excludeIds = [
    productId,
    ...sameCategory.map((p) => String(p._id)),
  ].filter(Boolean);

  const otherCategoryProducts = await getStorefrontProductCards({
    excludeIds,
    limit: RELATED_PRODUCTS_LIMIT - sameCategory.length,
    sortBy: "createdAt",
    sortOrder: "desc",
  });

  return [...sameCategory, ...otherCategoryProducts].slice(
    0,
    RELATED_PRODUCTS_LIMIT,
  );
}
