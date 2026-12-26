// src/constants/doubleSale.ts
// The two endings of "one alternator, two buyers", shown side by side.
import type { SaleMode, SaleModeOption, SaleStep } from "@/types/marketing";

export const SALE_SETUP_CAPTION = "One used alternator on the shelf. It is for sale in three places.";

export const SALE_MODES: SaleModeOption[] = [
  { value: "separate", label: "Separate systems", ok: false },
  { value: "together", label: "With Parts Manager", ok: true },
];

const LISTED: SaleStep["lanes"] = { ebay: "listed", website: "listed", counter: "listed" };

export const SALE_STORY: Record<SaleMode, SaleStep[]> = {
  separate: [
    { caption: "Three places to sell, three stock counts that never talk.", lanes: LISTED },
    {
      caption: "It sells on eBay. Nobody has updated the website or told the counter yet.",
      lanes: { ebay: "sold", website: "listed", counter: "listed" },
    },
    {
      caption: "A second customer pays for it on the website. You now owe a refund and an apology.",
      lanes: { ebay: "sold", website: "soldTwice", counter: "listed" },
    },
  ],
  together: [
    { caption: "Three places to sell, one stock count they all share.", lanes: LISTED },
    {
      caption: "It sells on eBay. The order comes in and the stock count drops to zero.",
      lanes: { ebay: "sold", website: "listed", counter: "listed" },
    },
    {
      caption: "The website and the counter both show it as gone. One part, one sale, no refund.",
      lanes: { ebay: "sold", website: "outOfStock", counter: "outOfStock" },
    },
  ],
};

export const SALE_STORY_STEPS = Math.max(...Object.values(SALE_STORY).map((steps) => steps.length));

export const SALE_STEP_MS = 2200;
