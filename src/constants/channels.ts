// src/constants/channels.ts
// Places a part can be sold; only channels the product supports today.
import type { SalesChannelKey } from "@/types/marketing";

export const SALES_CHANNELS: { key: SalesChannelKey; label: string }[] = [
  { key: "ebay", label: "eBay" },
  { key: "google", label: "Google Shopping" },
  { key: "meta", label: "Facebook and Instagram" },
  { key: "website", label: "Your website" },
  { key: "counter", label: "Your counter" },
];
