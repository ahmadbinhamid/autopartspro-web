import { cn } from "@/lib/cn";

/** The sample part followed through the journey. */
export function Headlight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 120" className={cn("w-full", className)} aria-hidden="true">
      <path d="M16 34 Q18 20 34 20 L150 30 Q184 40 190 92 Q190 102 178 102 L58 96 Q22 86 16 34 Z" className="fill-ink" />
      <path d="M26 36 Q28 28 38 28 L146 38 Q174 46 180 86 Q180 93 172 93 L62 87 Q32 78 26 36 Z" className="fill-bg-3" />
      <circle cx="76" cy="58" r="22" className="fill-ink-2" />
      <circle cx="76" cy="58" r="14" className="fill-note" />
      <circle cx="128" cy="66" r="18" className="fill-ink-2" />
      <circle cx="128" cy="66" r="11" className="fill-white" />
      <path d="M44 34 L60 36 L50 74 Q38 62 36 44 Z" className="fill-white/70" />
      <path d="M152 52 Q168 62 172 84 L158 84 Z" className="fill-accent" />
    </svg>
  );
}
