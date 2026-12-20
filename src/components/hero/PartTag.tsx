// src/components/hero/PartTag.tsx
// The shelf tag shown for the part picked on the ute.
import { MapPin } from "lucide-react";
import { ChannelList } from "@/components/marketing/ChannelList";
import type { UtePart } from "@/types/marketing";

export function PartTag({ part }: { part: UtePart }) {
  return (
    <div key={part.id} aria-live="polite" className="pop-in w-full rounded-xl bg-bg p-4 shadow-card sm:w-72">
      <div className="mx-auto h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
      <div className="mt-3 flex items-start justify-between gap-4">
        <div>
          <p className="text-lg leading-tight font-bold text-fg">{part.name}</p>
          <p className="mt-1 text-sm text-fg-muted">Fits {part.fits}</p>
        </div>
        <p className="font-display text-xl font-bold text-fg">{part.price}</p>
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-sm text-fg">
        <MapPin className="h-4 w-4 text-accent-strong" aria-hidden="true" />
        {part.shelf}
      </p>
      <div className="mt-3 border-t border-dashed border-border pt-3">
        <p className="mb-2 text-sm text-fg-muted">For sale on</p>
        <ChannelList />
      </div>
    </div>
  );
}
