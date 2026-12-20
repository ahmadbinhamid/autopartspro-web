import { QrCode } from "lucide-react";

export function TagScene() {
  return (
    <div className="mx-auto grid w-full max-w-lg grid-cols-[1.2fr_1fr] items-center gap-4 sm:gap-8">
      <div className="-rotate-3 rounded-lg bg-bg p-4 shadow-card sm:p-6">
        <div className="mx-auto h-4 w-4 rounded-full bg-accent" />
        <p className="mt-3 text-base leading-tight font-bold text-fg sm:text-lg">Headlight, right</p>
        <p className="mt-1 text-sm text-fg-muted">Hilux, 2015 to 2020</p>
        <QrCode className="my-3 h-auto w-full text-ink" strokeWidth={1.5} aria-hidden="true" />
        <p className="font-display text-2xl font-bold text-fg">$260</p>
        <p className="text-sm text-fg-muted">Aisle 2, bin 11</p>
      </div>
      <div className="rounded-3xl border-8 border-ink bg-ink-2 p-3 text-white shadow-card">
        <div className="relative overflow-hidden rounded-xl bg-ink p-4">
          <QrCode className="h-auto w-full opacity-70" strokeWidth={1.5} aria-hidden="true" />
          <span className="scan-line absolute inset-x-2 top-4 h-0.5 bg-accent" aria-hidden="true" />
        </div>
        <p className="mt-4 text-sm font-bold">Found it</p>
        <p className="mt-1 text-sm text-ink-muted">Headlight, right</p>
        <p className="mt-2 pb-2 text-sm font-semibold text-accent">1 in stock</p>
      </div>
    </div>
  );
}
