import { JewelryShopByGender } from "@/components/store/sections/jewelry-shop-by-gender";
import { lt } from "../localized";
import type { LocalizedText, SectionDefinition } from "../types";

export const shopByGender: SectionDefinition = {
  type: "shop-by-gender",
  version: 1,
  category: "content",
  designFollowsTheme: false,
  fields: [
    {
      key: "title",
      type: "text",
      translatable: true,
      default: "Shop by Gender",
    },
    {
      key: "subtitle",
      type: "text",
      translatable: true,
      default: "Discover jewellery designed for every generation.",
    },
  ],
  Render({ settings, ctx }) {
    return (
      <JewelryShopByGender
        title={
          lt(settings.title as LocalizedText, ctx.locale, ctx.defaultLanguage) ||
          "Shop by Gender"
        }
        subtitle={
          lt(settings.subtitle as LocalizedText, ctx.locale, ctx.defaultLanguage) ||
          "Discover jewellery designed for every generation."
        }
      />
    );
  },
  Skeleton: () => (
    <div className="w-full bg-[#FAF8F5] py-20 animate-pulse">
      <div className="mx-auto max-w-[1285px] px-4">
        <div className="h-8 w-48 bg-stone-200 rounded-md mx-auto mb-4" />
        <div className="h-4 w-72 bg-stone-200 rounded-md mx-auto mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="aspect-[4/4.3] bg-stone-200 rounded-[18px]" />
          <div className="aspect-[4/4.3] bg-stone-200 rounded-[18px]" />
          <div className="aspect-[4/4.3] bg-stone-200 rounded-[18px]" />
        </div>
      </div>
    </div>
  ),
};
