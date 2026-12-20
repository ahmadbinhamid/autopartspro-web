import { Check } from "lucide-react";
import { Headlight } from "@/components/journey/Headlight";

const FIELDS = [
  { label: "Part", value: "Headlight, right" },
  { label: "Fits", value: "Toyota Hilux, 2015 to 2020" },
  { label: "Condition", value: "Used, genuine" },
  { label: "Price", value: "$260" },
];

export function AddScene() {
  return (
    <div className="mx-auto w-full max-w-sm rounded-2xl bg-bg p-5 shadow-card">
      <div className="rounded-xl bg-bg-2 px-10 py-6">
        <Headlight />
      </div>
      <dl className="mt-4 divide-y divide-border">
        {FIELDS.map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between gap-4 py-3">
            <dt className="text-sm text-fg-muted">{label}</dt>
            <dd className="text-right font-semibold text-fg">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 flex items-center justify-center gap-2 rounded-full bg-ink py-3 font-semibold text-white">
        <Check className="h-5 w-5" aria-hidden="true" />
        Part saved
      </p>
    </div>
  );
}
