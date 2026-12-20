// src/components/marketing/ChannelMark.tsx
// Logo or icon for one place a part can be sold.
import { Globe, Store } from "lucide-react";
import { EbayLogo, GoogleMerchantLogo, MetaLogo } from "@/components/marketing/MarketplaceLogos";
import { cn } from "@/lib/cn";
import type { SalesChannelKey } from "@/types/marketing";

const MARKS = { ebay: EbayLogo, google: GoogleMerchantLogo, meta: MetaLogo, website: Globe, counter: Store };

export function ChannelMark({ channel, className }: { channel: SalesChannelKey; className?: string }) {
  const Mark = MARKS[channel];
  return <Mark className={cn("h-5 w-5 shrink-0", className)} aria-hidden="true" />;
}
