import { ChannelMark } from "@/components/marketing/ChannelMark";
import { cn } from "@/lib/cn";
import type { SalesChannelKey } from "@/types/marketing";

const ORDERS: { channel: SalesChannelKey; part: string; price: string; status: string; isNew?: boolean }[] = [
  { channel: "ebay", part: "Headlight, right", price: "$260", status: "Paid just now", isNew: true },
  { channel: "website", part: "Front bumper", price: "$290", status: "Ready to send" },
  { channel: "counter", part: "Alloy wheel", price: "$150", status: "Picked up" },
];

export function SoldScene() {
  return (
    <div className="mx-auto w-full max-w-md">
      <p className="mb-3 text-lg font-bold text-ink">Orders</p>
      <ul className="space-y-3">
        {ORDERS.map(({ channel, part, price, status, isNew }) => (
          <li key={part} className={cn("flex items-center gap-4 rounded-xl bg-bg p-4 shadow-card", isNew && "pop-in ring-4 ring-ink")}>
            <ChannelMark channel={channel} className="h-6 w-9" />
            <div className="flex-1">
              <p className="font-bold text-fg">{part}</p>
              <p className="text-sm text-fg-muted">{status}</p>
            </div>
            <p className="font-display text-lg font-bold text-fg">{price}</p>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex items-center justify-between rounded-xl bg-ink px-5 py-4 text-white">
        <p className="font-semibold">Headlight, right</p>
        <p className="text-right">
          <span className="block font-display text-2xl font-bold text-accent">0 in stock</span>
          <span className="text-sm text-ink-muted">was 1 a moment ago</span>
        </p>
      </div>
    </div>
  );
}
