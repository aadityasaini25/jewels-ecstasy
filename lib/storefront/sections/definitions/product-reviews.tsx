import {
  JewelryExperiencePillars,
  JewelryPDPReviewsCard,
} from "@/components/products/jewelry-pdp-features";
import type { SectionDefinition } from "../types";

/**
 * Joyalukkas 3 Experience Banners & Product Review Card matching reference screenshot:
 * Gift Something NEW, Jewellery SPECIAL, Visit the STORE,
 * followed by Crown star icon, rating summary, Write a Review CTA, rating breakdown,
 * and verified buyer Supercoins reward badge.
 */
export const productReviews: SectionDefinition = {
  type: "product-reviews",
  version: 1,
  category: "products",
  templates: ["product"],
  maxPerPage: 1,
  resourceType: "product",
  fields: [],
  Render({ ctx }) {
    const resource = ctx.resource;
    if (resource?.type !== "product") return null;
    const p = resource.product as unknown as { rating?: number; reviewCount?: number };
    return (
      <div className="container mx-auto mt-4 scroll-mt-[calc(var(--storefront-header-height,4rem)+5rem)] px-4 space-y-6">
        <JewelryExperiencePillars />
        <JewelryPDPReviewsCard
          rating={typeof p.rating === "number" ? p.rating : 0}
          reviewCount={typeof p.reviewCount === "number" ? p.reviewCount : 0}
        />
      </div>
    );
  },
  Skeleton: () => null,
};

