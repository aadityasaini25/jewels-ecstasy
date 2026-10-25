import type { SectionDefinition } from "../types";

export const productReviews: SectionDefinition = {
  type: "product-reviews",
  version: 1,
  category: "products",
  templates: ["product"],
  maxPerPage: 1,
  resourceType: "product",
  fields: [],
  Render() {
    return null;
  },
  Skeleton: () => null,
};

