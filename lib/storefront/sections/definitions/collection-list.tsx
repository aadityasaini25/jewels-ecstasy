import { CollectionList } from "@/components/store/sections/collection-list";
import { JewelryCollectionsCarousel } from "@/components/store/sections/jewelry-collections-carousel";
import { TileRowSkeleton } from "@/components/store/sections/section-skeletons";
import { getStorefrontCollections } from "@/lib/storefront/storefront-collections";
import { lt } from "../localized";
import type { LocalizedText, SectionDefinition, SectionRenderProps } from "../types";

const standard = ({ settings, ctx }: SectionRenderProps) => (
  <CollectionList
    locale={ctx.locale}
    title={lt(settings.title as LocalizedText, ctx.locale, ctx.defaultLanguage)}
    limit={settings.limit as number}
    vendor={ctx.vendor}
  />
);

/**
 * The store's own published collections that have products and a picture —
 * never a fixed list. With none, the section renders nothing.
 */
const jewelry = async ({ settings, ctx }: SectionRenderProps) => {
  const { data } = await getStorefrontCollections({ page: 1, limit: 12 });
  const collections = (data as Array<{
    _id: unknown;
    title?: string;
    slug?: string;
    handle?: string;
    image?: { url?: string; alt?: string } | string;
    productCount?: number;
  }>)
    .filter((c) => (c.productCount ?? 0) > 0 && (c.slug || c.handle) && c.title)
    .map((c) => ({
      id: String(c._id),
      name: c.title || "",
      image: typeof c.image === "string" ? c.image : c.image?.url || "",
      href: `/collections/${c.slug || c.handle}`,
      alt: (typeof c.image === "object" && c.image?.alt) || c.title || "",
    }))
    .filter((c) => c.image);
  if (collections.length === 0) return null;
  return (
    <JewelryCollectionsCarousel
      title={lt(settings.title as LocalizedText, ctx.locale, ctx.defaultLanguage) || "Our Collections"}
      subtitle={lt(settings.subtitle as LocalizedText, ctx.locale, ctx.defaultLanguage)}
      collections={collections}
    />
  );
};

export const collectionList: SectionDefinition = {
  type: "collection-list",
  version: 1,
  category: "categories",
  variants: [
    { key: "standard", name: "Standard Grid", Render: standard, Skeleton: () => <TileRowSkeleton tiles={4} /> },
    { key: "jewelry", name: "Jewelry Overlapping Carousel", Render: jewelry, Skeleton: () => <TileRowSkeleton tiles={5} /> },
  ],
  fields: [
    { key: "title", type: "text", translatable: true, default: "Our Collections" },
    {
      key: "subtitle",
      type: "text",
      translatable: true,
      default: "Discover Diamonds that become part of your precious moments.",
      variants: ["jewelry"],
    },
    { key: "limit", type: "number", default: 4, min: 2, max: 12 },
  ],
  Render: standard,
  Skeleton: () => <TileRowSkeleton tiles={4} />,
};

