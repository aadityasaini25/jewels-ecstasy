import { JewelryVideoTestimonials } from "@/components/store/sections/jewelry-video-testimonials";
import { TileRowSkeleton } from "@/components/store/sections/section-skeletons";
import { lt } from "../localized";
import type { LocalizedText, SectionDefinition } from "../types";

export const videoTestimonials: SectionDefinition = {
  type: "video-testimonials",
  version: 1,
  category: "content",
  designFollowsTheme: false,
  fields: [
    { key: "title", type: "text", translatable: true, default: "Moments of Pure Sparkle" },
    {
      key: "subtitle",
      type: "text",
      translatable: true,
      default:
        "Listen to our patrons share their unforgettable wedding vows, milestone surprises, and cherished family celebrations with Jewels Ecstasy.",
    },
  ],
  Render({ settings, ctx }) {
    return (
      <JewelryVideoTestimonials
        title={
          lt(settings.title as LocalizedText, ctx.locale, ctx.defaultLanguage) ||
          "Moments of Pure Sparkle"
        }
        subtitle={
          lt(settings.subtitle as LocalizedText, ctx.locale, ctx.defaultLanguage) ||
          "Listen to our patrons share their unforgettable wedding vows, milestone surprises, and cherished family celebrations with Jewels Ecstasy."
        }
      />
    );
  },
  Skeleton: () => (
    <TileRowSkeleton
      tiles={3}
      aspectClassName="h-60"
      columnsClassName="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
    />
  ),
};
