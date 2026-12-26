// src/components/doubleSale/SaleLane.tsx
// One sales channel's view of the same part at this moment of the story.
import { ChannelMark } from "@/components/marketing/ChannelMark";
import { cn } from "@/lib/cn";
import type { SaleLaneState, SalesChannelKey } from "@/types/marketing";

const STATE: Record<SaleLaneState, { label: string; detail: string; className: string }> = {
  listed: { label: "1 in stock", detail: "Anyone can buy it", className: "bg-bg text-fg" },
  sold: { label: "Sold", detail: "Buyer one has paid", className: "bg-ok text-ink" },
  soldTwice: { label: "Sold again", detail: "Buyer two has paid, but it is gone", className: "bg-danger text-ink" },
  outOfStock: { label: "Out of stock", detail: "Nobody else can buy it", className: "bg-ink-2 text-white" },
};

interface SaleLaneProps {
  channel: SalesChannelKey;
  name: string;
  state: SaleLaneState;
}

export function SaleLane({ channel, name, state }: SaleLaneProps) {
  const { label, detail, className } = STATE[state];
  return (
    <li className={cn("flex items-center gap-3 rounded-xl px-4 py-4 transition-colors duration-500 sm:gap-4 sm:px-5", className)}>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-ink">
        <ChannelMark channel={channel} className={channel === "ebay" ? "h-6 w-9" : undefined} />
      </span>
      <span className="flex-1 font-semibold">{name}</span>
      <span key={state} className="pop-in text-right">
        <span className="block font-display text-lg font-bold sm:text-xl">{label}</span>
        <span className="block text-sm">{detail}</span>
      </span>
    </li>
  );
}
