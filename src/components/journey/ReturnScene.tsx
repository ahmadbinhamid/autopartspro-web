import { Star } from "lucide-react";

const STARS = [1, 2, 3, 4, 5];

export function ReturnScene() {
  return (
    <div className="mx-auto w-full max-w-md space-y-4">
      <div className="rounded-2xl bg-bg p-6 shadow-card">
        <p className="text-sm text-fg-muted">A few days after delivery</p>
        <p className="mt-1 text-xl font-bold text-fg">How is the headlight going?</p>
        <p className="mt-4 flex gap-2" aria-hidden="true">
          {STARS.map((n) => (
            <Star key={n} className="h-8 w-8 fill-accent text-accent" />
          ))}
        </p>
      </div>
      <div className="ml-6 rounded-2xl bg-ink p-6 text-white shadow-card sm:ml-14">
        <p className="text-sm text-ink-muted">A thank you, just for them</p>
        <p className="mt-1 text-xl font-bold">$20 off your next part</p>
        <p className="mt-4 w-fit rounded-lg border border-dashed border-white/40 px-4 py-2 font-display text-lg font-bold">PM-7KQ2MX</p>
      </div>
      <p className="w-fit rounded-full bg-bg px-5 py-3 font-semibold text-fg shadow-card">New order: rear door, $380</p>
    </div>
  );
}
