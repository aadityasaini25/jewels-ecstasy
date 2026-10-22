import { Testimonials } from "@/components/store/sections/testimonials";
import { LuxeTestimonials } from "@/components/store/sections/themes/luxe-testimonials";
import { JewelryVideoTestimonials } from "@/components/store/sections/jewelry-video-testimonials";
import { TileRowSkeleton } from "@/components/store/sections/section-skeletons";
import { lt } from "../localized";
import type { LocalizedText, SectionDefinition, SectionRenderProps } from "../types";

/** The quotes' settings, read once for whichever design draws them. */
function testimonialProps({ settings, ctx }: SectionRenderProps) {
  return {
    locale: ctx.locale,
    title: lt(settings.title as LocalizedText, ctx.locale, ctx.defaultLanguage),
    minRating: settings.minRating as number,
    limit: settings.limit as number,
  };
}

export const testimonials: SectionDefinition = {
  type: "testimonials",
  version: 1,
  category: "content",
  designFollowsTheme: true,
  variants: [
    {
      key: "classic",
      name: "Cards",
      Render: (props) => <Testimonials {...testimonialProps(props)} />,
    },
    {
      key: "luxe",
      name: "Editorial",
      Render: (props) => <LuxeTestimonials {...testimonialProps(props)} />,
    },
    {
      key: "video",
      name: "Video Testimonials",
      Render: ({ settings, ctx }) => (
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
      ),
    },
  ],
  fields: [
    { key: "title", type: "text", translatable: true, default: "What Our Customers Say" },
    { key: "subtitle", type: "text", translatable: true, default: "" },
    { key: "minRating", type: "number", default: 4, min: 1, max: 5 },
    { key: "limit", type: "number", default: 6, min: 3, max: 12 },
  ],
  Render(props) {
    if (props.settings.variant === "video" || props.settings.variantKey === "video") {
      return (
        <JewelryVideoTestimonials
          title={
            lt(props.settings.title as LocalizedText, props.ctx.locale, props.ctx.defaultLanguage) ||
            "Moments of Pure Sparkle"
          }
          subtitle={lt(props.settings.subtitle as LocalizedText, props.ctx.locale, props.ctx.defaultLanguage)}
        />
      );
    }
    return <Testimonials {...testimonialProps(props)} />;
  },
  Skeleton: () => (
    <TileRowSkeleton
      tiles={3}
      aspectClassName="h-40"
      columnsClassName="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
    />
  ),
};
