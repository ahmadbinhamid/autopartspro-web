// src/constants/doubleSale.ts
// The two endings of "one alternator, two buyers", step by step.
import type { SaleMode, SaleStep } from "@/types/marketing";

export const SALE_MODES: { value: SaleMode; label: string }[] = [
  { value: "separate", label: "Separate systems" },
  { value: "together", label: "With Parts Manager" },
];

const START: SaleStep = {
  caption: "One used alternator on the shelf. It is for sale in three places.",
  lanes: { ebay: "listed", website: "listed", counter: "listed" },
};

export const SALE_STORY: Record<SaleMode, SaleStep[]> = {
  separate: [
    START,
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
    START,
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

export const SALE_STEP_MS = 2200;
