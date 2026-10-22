import { JewelryTrustBar } from "@/components/store/sections/jewelry-trust-bar";
import type { SectionDefinition } from "../types";

export const trustBar: SectionDefinition = {
  type: "trust-bar",
  version: 1,
  category: "content",
  designFollowsTheme: false,
  fields: [],
  Render() {
    return <JewelryTrustBar />;
  },
  Skeleton: () => (
    <div className="w-full bg-[#FAF7F2] border-y border-[#EDE6DC] py-4">
      <div className="mx-auto max-w-5xl h-10 animate-pulse bg-skeleton/40 rounded-full" />
    </div>
  ),
};
