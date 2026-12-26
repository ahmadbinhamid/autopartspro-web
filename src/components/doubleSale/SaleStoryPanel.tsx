// src/components/doubleSale/SaleStoryPanel.tsx
// One ending of the double-sale story: its channels and what just happened.
import { SaleLane } from "@/components/doubleSale/SaleLane";
import { cn } from "@/lib/cn";
import type { SaleStep } from "@/types/marketing";

const LANES = [
  { key: "ebay", name: "eBay" },
  { key: "website", name: "Your website" },
  { key: "counter", name: "Your counter" },
] as const;

interface SaleStoryPanelProps {
  label: string;
  ok: boolean;
  step: SaleStep;
}

export function SaleStoryPanel({ label, ok, step }: SaleStoryPanelProps) {
  return (
    <div className="flex flex-col rounded-2xl border border-ink-2 bg-ink p-5 shadow-soft sm:p-6">
      <h3 className="flex items-center gap-2.5 font-display text-xl font-bold">
        <span aria-hidden className={cn("h-2.5 w-2.5 rounded-full", ok ? "bg-ok" : "bg-danger")} />
        {label}
      </h3>
      <ul className="mt-5 space-y-3">
        {LANES.map(({ key, name }) => (
          <SaleLane key={key} channel={key} name={name} state={step.lanes[key]} />
        ))}
      </ul>
      <p aria-live="polite" className="mt-5 min-h-16 text-lg leading-snug font-semibold">
        {step.caption}
      </p>
    </div>
  );
}
