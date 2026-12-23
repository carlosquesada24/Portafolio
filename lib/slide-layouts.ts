import type { SlideType } from "@/data/projects";
import type { text } from "@/lib/typography";

export type SlideLayout = {
  grid: string;
  block: string;
  blockText: keyof typeof text;
};

export const slideLayouts = {
  content: {
    grid: "grid min-w-0 gap-12 sm:gap-16",
    block: " flex min-w-0 flex-col items-center gap-4 text-center", //w-[500px]
    blockText: "body",
  },
  flow: {
    grid: "  grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-6",
    block:
      "flex min-w-0 flex-col items-center gap-4 rounded-2xl p-5 text-center sm:p-6",
    blockText: "small",
  },
} as const satisfies Record<SlideType, SlideLayout>;
