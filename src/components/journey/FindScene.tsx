import { ChevronDown } from "lucide-react";
import { Headlight } from "@/components/journey/Headlight";

const VEHICLE = ["Toyota", "Hilux", "2017"];

export function FindScene() {
  return (
    <div className="mx-auto w-full max-w-md">
      <div className="overflow-hidden rounded-2xl bg-bg shadow-card">
        <p className="bg-ink px-5 py-3 text-sm font-semibold text-white">yourpartsstore.com.au</p>
        <div className="p-5">
          <p className="font-bold text-fg">Find parts for your car</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {VEHICLE.map((value) => (
              <span key={value} className="flex items-center justify-between gap-1 rounded-lg border border-border px-3 py-2.5 text-sm font-semibold text-fg">
                {value}
                <ChevronDown className="h-4 w-4 shrink-0 text-fg-muted" aria-hidden="true" />
              </span>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-4 rounded-xl bg-bg-2 p-3">
            <Headlight className="w-24 shrink-0" />
            <div>
              <p className="leading-tight font-bold text-fg">Headlight, right</p>
              <p className="mt-1 text-sm text-fg-muted">Fits your Hilux</p>
              <p className="font-display text-lg font-bold text-fg">$260</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4 space-y-2 text-sm">
        <p className="w-fit rounded-2xl rounded-bl-sm bg-bg px-4 py-2.5 text-fg shadow-card">Does this fit a 2017 SR5?</p>
        <p className="ml-auto w-fit rounded-2xl rounded-br-sm bg-ink px-4 py-2.5 text-white">Yes it does. Here is the link.</p>
      </div>
    </div>
  );
}
