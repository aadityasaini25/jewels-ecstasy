import {
  SERVICE_BENEFIT_ICONS,
  ServiceBenefits,
  type ServiceBenefitItem,
} from "@/components/store/sections/service-benefits";
import { ElectronicsServiceBenefits } from "@/components/store/sections/themes/electronics-service-benefits";
import { JewelryServiceBenefits } from "@/components/store/sections/jewelry-service-benefits";
import { JewelryVideoPromises } from "@/components/store/sections/jewelry-video-promises";
import { JewelryTrustBar } from "@/components/store/sections/jewelry-trust-bar";
import { lt } from "../localized";
import type {
  BlockInstance,
  LocalizedText,
  SectionDefinition,
  SectionRenderContext,
} from "../types";

/** The visible perks, resolved once for whichever design draws them. */
function benefitItems(
  blocks: BlockInstance[],
  ctx: SectionRenderContext,
): ServiceBenefitItem[] {
  return blocks
    .filter((block) => block.visible)
    .map((block) => ({
      id: block.id,
      icon: block.settings.icon as string,
      title: lt(block.settings.title as LocalizedText, ctx.locale, ctx.defaultLanguage),
      text: lt(block.settings.text as LocalizedText, ctx.locale, ctx.defaultLanguage),
    }));
}

export const serviceBenefits: SectionDefinition = {
  type: "service-benefits",
  version: 1,
  category: "content",
  // Two drawings of the same perks; the active template picks one.
  designFollowsTheme: true,
  variants: [
    {
      key: "classic",
      name: "Classic",
      Render: ({ blocks, ctx }) => <ServiceBenefits items={benefitItems(blocks, ctx)} />,
    },
    {
      key: "electronics",
      name: "Spec bar",
      Render: ({ blocks, ctx }) => (
        <ElectronicsServiceBenefits items={benefitItems(blocks, ctx)} />
      ),
    },
    {
      key: "jewelry",
      name: "International Certifications",
      Render: ({ settings, ctx }) => (
        <JewelryServiceBenefits
          title={
            lt(settings.title as LocalizedText, ctx.locale, ctx.defaultLanguage) ||
            "100% Certified by International Standards"
          }
          subtitle={lt(settings.subtitle as LocalizedText, ctx.locale, ctx.defaultLanguage)}
        />
      ),
    },
    {
      key: "trust-bar",
      name: "Trust Benefits Bar",
      Render: () => <JewelryTrustBar />,
    },
    {
      key: "orra-promises",
      name: "ORRA Promises & Craftsmanship",
      Render: ({ settings, ctx }) => (
        <JewelryVideoPromises
          heading={
            lt(settings.heading as LocalizedText, ctx.locale, ctx.defaultLanguage) ||
            "A Legacy of Natural Diamonds"
          }
          introText={
            lt(settings.introText as LocalizedText, ctx.locale, ctx.defaultLanguage) ||
            "ORRA celebrates the timeless beauty of natural diamonds through exquisite jewellery crafted with precision and passion. Rooted in a rich heritage of diamond expertise, every ORRA creation reflects exceptional craftsmanship, refined design, and enduring elegance — made to illuminate every occasion and every story."
          }
          videoUrl={settings.videoUrl as string}
          videoPoster={(settings.videoPoster as string) || "/images/craftsmanship-video-poster.jpg"}
          promisesHeading={
            lt(settings.promisesHeading as LocalizedText, ctx.locale, ctx.defaultLanguage) ||
            "ORRA Promises – Excellence You Can Trust"
          }
        />
      ),
    },
  ],
  fields: [
    {
      key: "title",
      type: "text",
      translatable: true,
      default: "100% Certified by International Standards",
    },
    {
      key: "subtitle",
      type: "text",
      translatable: true,
      default: "",
    },
    {
      key: "heading",
      type: "text",
      translatable: true,
      default: "A Legacy of Natural Diamonds",
      variants: ["orra-promises"],
    },
    {
      key: "introText",
      type: "textarea",
      translatable: true,
      default:
        "ORRA celebrates the timeless beauty of natural diamonds through exquisite jewellery crafted with precision and passion. Rooted in a rich heritage of diamond expertise, every ORRA creation reflects exceptional craftsmanship, refined design, and enduring elegance — made to illuminate every occasion and every story.",
      variants: ["orra-promises"],
    },
    {
      key: "videoPoster",
      type: "image",
      default: "/images/craftsmanship-video-poster.jpg",
      variants: ["orra-promises"],
    },
    {
      key: "videoUrl",
      type: "text",
      default: "",
      variants: ["orra-promises"],
    },
    {
      key: "promisesHeading",
      type: "text",
      translatable: true,
      default: "ORRA Promises – Excellence You Can Trust",
      variants: ["orra-promises"],
    },
  ],
  blocks: [
    {
      type: "benefit",
      max: 8,
      fields: [
        {
          key: "icon",
          type: "select",
          options: SERVICE_BENEFIT_ICONS,
          default: "truck",
        },
        { key: "title", type: "text", translatable: true, default: "" },
        { key: "text", type: "text", translatable: true, default: "" },
      ],
    },
  ],
  starter: {
    blocks: [
      {
        type: "benefit",
        settings: {
          icon: "returns",
          title: "7 DAYS RETURN POLICY",
          text: "Hassle-free, Complete peace of Mind",
        },
      },
      {
        type: "benefit",
        settings: {
          icon: "diamond",
          title: "100% EXCHANGE & 80% BUYBACK",
          text: "Assured Value, Forever Secure",
        },
      },
      {
        type: "benefit",
        settings: {
          icon: "truck",
          title: "FREE & SAFE SHIPPING",
          text: "Insured Delivery, Worry-free Arrival",
        },
      },
      {
        type: "benefit",
        settings: {
          icon: "certificate",
          title: "IGI & BIS CERTIFIED",
          text: "Certified Authenticity, Trusted Quality",
        },
      },
      {
        type: "benefit",
        settings: {
          icon: "cod",
          title: "CASH ON DELIVERY",
          text: "Pay When Your Order Arrives",
        },
      },
    ],
  },
  Render({ settings, blocks, ctx }) {
    if (settings?.variant === "trust-bar" || settings?.variantKey === "trust-bar") {
      return <JewelryTrustBar />;
    }
    return <ServiceBenefits items={benefitItems(blocks, ctx)} />;
  },
};
