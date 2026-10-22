import { CollectionList } from "@/components/store/sections/collection-list";
import { JewelryCollectionsCarousel } from "@/components/store/sections/jewelry-collections-carousel";
import { TileRowSkeleton } from "@/components/store/sections/section-skeletons";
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

const jewelry = ({ settings, ctx }: SectionRenderProps) => (
  <JewelryCollectionsCarousel
    title={lt(settings.title as LocalizedText, ctx.locale, ctx.defaultLanguage) || "Our Collections"}
    subtitle={lt(settings.subtitle as LocalizedText, ctx.locale, ctx.defaultLanguage) || "Discover Diamonds that become part of your precious moments."}
  />
);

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

