import { cn } from "@/lib/cn";

const FINS = [-38, -19, 0, 19, 38];

/** The part both buyers want. */
export function Alternator({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 180" className={cn("w-full", className)} role="img" aria-label="An alternator">
      <path d="M84 26 H104 V52 H84 Z M84 130 H104 V158 H84 Z" className="fill-fg-muted" />
      <circle cx="94" cy="20" r="14" className="fill-fg-muted" />
      <circle cx="94" cy="20" r="6" className="fill-ink" />
      <path d="M62 44 H150 Q172 44 172 66 V114 Q172 136 150 136 H62 Q44 136 44 118 V62 Q44 44 62 44 Z" className="fill-bg-3" />
      <path d="M44 104 H172 V114 Q172 136 150 136 H62 Q44 136 44 118 Z" className="fill-ink/15" />
      <rect x="98" y="44" width="16" height="92" className="fill-fg-muted" />
      {FINS.map((y) => (
        <path key={y} d={`M122 ${90 + y} H162`} className="stroke-ink-2" strokeWidth="7" strokeLinecap="round" />
      ))}
      <path d="M22 58 H44 V122 H22 Q14 122 14 112 V68 Q14 58 22 58 Z" className="fill-fg-muted" />
      <path d="M22 58 V122 M30 58 V122 M38 58 V122" className="stroke-ink" strokeWidth="3" />
      <rect x="4" y="82" width="12" height="16" rx="3" className="fill-bg-3" />
      <rect x="172" y="76" width="22" height="28" rx="4" className="fill-accent" />
    </svg>
  );
}
