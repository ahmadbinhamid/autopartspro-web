// src/components/audience/AudienceScene.tsx
// A small drawing of each kind of business.
import type { ReactNode } from "react";
import type { AudienceKey } from "@/types/marketing";

function CarBody({ x, y, className }: { x: number; y: number; className: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 52 Q0 36 16 33 L44 28 L66 6 Q70 2 78 2 H126 Q134 2 140 8 L158 28 Q182 30 182 46 V60 H0 Z" className={className} />
      <path d="M58 28 L74 12 H96 V28 Z M102 28 V12 H126 L142 28 Z" className="fill-ink-2" />
      <path d="M0 48 H182 V60 H0 Z" className="fill-ink/20" />
      <circle cx="40" cy="60" r="14" className="fill-ink" />
      <circle cx="142" cy="60" r="14" className="fill-ink" />
    </g>
  );
}

function Box({ x, y, w = 44, h = 34 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} className="fill-accent" />
      <rect x={x + w * 0.68} y={y} width={w * 0.32} height={h} className="fill-ink/15" />
      <rect x={x + w * 0.36} y={y} width={w * 0.16} height={h} className="fill-white/60" />
    </g>
  );
}

const SCENES: Record<AudienceKey, ReactNode> = {
  wrecker: (
    <>
      <CarBody x={40} y={196} className="fill-fg-muted" />
      <CarBody x={56} y={126} className="fill-accent" />
      <CarBody x={34} y={56} className="fill-white" />
      <path d="M300 272 V44 H452" className="fill-none stroke-ink" strokeWidth="14" />
      <path d="M300 100 L356 44" className="fill-none stroke-ink" strokeWidth="8" />
      <path d="M420 44 V104" className="stroke-ink" strokeWidth="4" />
      <path d="M390 118 H450 V150 H390 Z" className="fill-white" />
      <path d="M390 138 H450 V150 H390 Z" className="fill-ink/20" />
      <path d="M420 104 L396 118 M420 104 L444 118" className="stroke-ink" strokeWidth="4" />
      <circle cx="372" cy="250" r="22" className="fill-ink" />
      <circle cx="372" cy="250" r="9" className="fill-white" />
      <circle cx="416" cy="250" r="22" className="fill-ink" />
      <circle cx="416" cy="250" r="9" className="fill-white" />
    </>
  ),
  shop: (
    <>
      <path d="M60 40 H420 V196 H60 Z" className="fill-ink" />
      <path d="M60 88 H420 M60 142 H420" className="stroke-fg-muted" strokeWidth="6" />
      {[76, 130, 262, 354].map((x) => <Box key={x} x={x} y={51} />)}
      {[100, 206, 300].map((x) => <Box key={x} x={x} y={105} />)}
      <circle cx="218" cy="66" r="19" className="fill-white" />
      <circle cx="218" cy="66" r="7" className="fill-ink" />
      <rect x="360" y="114" width="46" height="25" className="fill-white" />
      <path d="M30 196 H450 V272 H30 Z" className="fill-white" />
      <path d="M30 196 H450 V210 H30 Z" className="fill-fg-muted" />
      <rect x="300" y="146" width="84" height="46" rx="5" className="fill-bg-3" />
      <rect x="307" y="153" width="70" height="32" className="fill-ink-2" />
      <path d="M318 176 L334 164 L346 172 L366 158" className="fill-none stroke-accent" strokeWidth="4" />
    </>
  ),
  online: (
    <>
      <path d="M20 238 H460 V252 H20 Z" className="fill-ink" />
      <rect x="84" y="80" width="220" height="140" rx="10" className="fill-ink" />
      <rect x="95" y="91" width="198" height="118" className="fill-white" />
      <path d="M60 220 H328 L340 238 H48 Z" className="fill-fg-muted" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={106 + i * 62} y="104" width="52" height="44" className="fill-bg-3" />
          <rect x={106 + i * 62} y="156" width="38" height="7" className="fill-ink-2" />
          <rect x={106 + i * 62} y="170" width="24" height="7" className="fill-accent" />
        </g>
      ))}
      <Box x={356} y={190} w={76} h={48} />
      <Box x={366} y={146} w={58} h={44} />
      <Box x={374} y={112} w={44} h={34} />
    </>
  ),
  trade: (
    <>
      <path d="M56 92 H290 V240 H56 Q44 240 44 228 V104 Q44 92 56 92 Z" className="fill-white" />
      <path d="M290 122 H362 Q376 122 384 134 L418 178 Q440 184 440 204 V240 H290 Z" className="fill-accent" />
      <path d="M44 210 H440 V240 H44 Z" className="fill-ink/20" />
      <path d="M312 138 H358 Q366 138 371 145 L394 178 H312 Z" className="fill-ink-2" />
      <Box x={76} y={122} />
      <Box x={128} y={122} />
      <Box x={102} y={160} w={56} h={40} />
      <circle cx="112" cy="244" r="28" className="fill-ink" />
      <circle cx="112" cy="244" r="12" className="fill-white" />
      <circle cx="366" cy="244" r="28" className="fill-ink" />
      <circle cx="366" cy="244" r="12" className="fill-white" />
    </>
  ),
};

export function AudienceScene({ audience }: { audience: AudienceKey }) {
  return (
    <svg key={audience} viewBox="0 20 480 262" className="pop-in w-full" aria-hidden="true">
      <path d="M0 270 H480 V276 H0 Z" className="fill-ink/25" />
      {SCENES[audience]}
    </svg>
  );
}
