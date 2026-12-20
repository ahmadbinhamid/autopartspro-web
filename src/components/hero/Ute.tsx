// src/components/hero/Ute.tsx
// Side view of a dual-cab ute whose parts can be pulled off and picked.
import type { ReactNode } from "react";
import { UtePartGroup } from "@/components/hero/UtePartGroup";
import { UTE_PARTS } from "@/constants/uteParts";
import type { UtePartId } from "@/types/marketing";

interface UteProps {
  pulled: boolean;
  selected: UtePartId;
  onSelect: (id: UtePartId) => void;
}

const PAINT = "ute-skin fill-white";
const SHADE = "fill-ink/12";
const LINE = "fill-none stroke-ink/35";
const SPOKES = [0, 60, 120, 180, 240, 300];

function Wheel({ cx }: { cx: number }) {
  return (
    <g transform={`translate(${cx} 440)`}>
      <circle r="66" className="fill-ink" />
      <circle r="59" className="fill-none stroke-ink-2" strokeWidth="4" />
      <circle r="43" className="ute-skin fill-bg-3" />
      <circle r="43" className="fill-none stroke-ink/40" strokeWidth="3" />
      {SPOKES.map((angle) => (
        <path key={angle} d="M-9 -15 L-6 -37 Q0 -40 6 -37 L9 -15 Z" transform={`rotate(${angle + 30})`} className="fill-ink-2" />
      ))}
      <circle r="10" className="fill-white stroke-ink/50" strokeWidth="3" />
    </g>
  );
}

const SHAPES: Record<UtePartId, ReactNode> = {
  engine: (
    <g transform="translate(252 59) scale(0.72)">
      <path d="M838 300 H968 V392 L948 412 H858 L838 392 Z" className="ute-skin fill-bg-3" />
      <path d="M838 366 H968 V392 L948 412 H858 L838 392 Z" className={SHADE} />
      <rect x="850" y="280" width="106" height="24" rx="6" className="fill-ink-2" />
      {[866, 890, 914, 938].map((x) => (
        <rect key={x} x={x - 5} y="268" width="10" height="16" rx="2" className="fill-fg-muted" />
      ))}
      <path d="M838 318 H812 Q804 318 804 330 V352 H838" className="fill-fg-muted" />
      <circle cx="980" cy="372" r="24" className="fill-ink-2" />
      <circle cx="980" cy="372" r="9" className="fill-bg-3" />
      <circle cx="976" cy="322" r="15" className="fill-fg-muted" />
      <path d="M862 324 H944 M862 340 H944 M862 356 H944" className={LINE} strokeWidth="4" />
    </g>
  ),
  rearWheel: <Wheel cx={270} />,
  frontWheel: <Wheel cx={900} />,
  tray: (
    <>
      <path d="M96 268 H444 V425 H351 A82 82 0 0 0 189 425 H112 Q96 425 96 408 Z" className={PAINT} />
      <path d="M96 366 H215 A82 82 0 0 0 189 425 H112 Q96 425 96 408 Z M325 366 H444 V425 H351 A82 82 0 0 0 325 366 Z" className={SHADE} />
      <path d="M90 258 H448 V274 H90 Z" className="fill-ink-2" />
      <path d="M116 300 H426" className={LINE} strokeWidth="3" />
    </>
  ),
  tailLight: (
    <>
      <rect x="86" y="286" width="26" height="78" rx="6" className="ute-skin fill-danger" />
      <rect x="86" y="314" width="26" height="20" className="fill-white/80" />
    </>
  ),
  rearDoor: (
    <>
      <path d="M452 268 L478 172 Q482 158 497 158 H609 V420 H472 Q452 420 452 402 Z" className={PAINT} />
      <path d="M452 366 H609 V420 H472 Q452 420 452 402 Z" className={SHADE} />
      <path d="M470 260 L491 181 Q493 173 502 173 H597 V260 Z" className="fill-ink-2" />
      <path d="M520 260 L546 173 H566 L540 260 Z" className="fill-white/15" />
      <rect x="560" y="286" width="36" height="10" rx="5" className="fill-ink-2" />
    </>
  ),
  frontDoor: (
    <>
      <path d="M617 158 H690 Q706 158 717 171 L789 260 L800 290 V404 Q800 420 784 420 H617 Z" className={PAINT} />
      <path d="M617 366 H800 V404 Q800 420 784 420 H617 Z" className={SHADE} />
      <path d="M629 173 H687 Q699 173 707 183 L769 260 H629 Z" className="fill-ink-2" />
      <path d="M664 260 L690 176 L706 183 L684 260 Z" className="fill-white/15" />
      <rect x="630" y="286" width="36" height="10" rx="5" className="fill-ink-2" />
      <path d="M752 246 H782 Q790 246 790 254 V272 H762 Q752 272 752 262 Z" className="fill-ink" />
    </>
  ),
  guard: (
    <>
      <path d="M808 268 L986 276 Q1022 292 1032 330 L1038 372 V425 H981 A82 82 0 0 0 819 425 H808 Z" className={PAINT} />
      <path d="M808 366 H845 A82 82 0 0 0 819 425 H808 Z M955 366 H1037 L1038 425 H981 A82 82 0 0 0 955 366 Z" className={SHADE} />
      <path d="M822 306 H940" className={LINE} strokeWidth="3" />
    </>
  ),
  bonnet: (
    <>
      <path d="M800 262 L830 248 Q944 244 1006 264 Q1032 273 1036 294 L986 282 L808 274 Z" className={PAINT} />
      <path d="M808 274 L986 282 L1036 294 Q1034 288 1030 283 L986 272 L804 266 Z" className={SHADE} />
    </>
  ),
  headlight: (
    <>
      <path d="M986 298 L1030 304 Q1044 324 1044 344 L1000 340 Q986 322 986 298 Z" className="ute-skin fill-note" />
      <circle cx="1014" cy="322" r="11" className="fill-white stroke-ink/50" strokeWidth="3" />
      <path d="M986 298 L1030 304 Q1044 324 1044 344 L1000 340 Q986 322 986 298 Z" className={LINE} strokeWidth="3" />
    </>
  ),
  bumper: (
    <>
      <path d="M1000 372 H1056 Q1070 374 1070 390 V418 Q1070 438 1050 438 H990 Q986 400 1000 372 Z" className="ute-skin fill-ink-2" />
      <rect x="1020" y="394" width="34" height="10" rx="5" className="fill-white/40" />
    </>
  ),
};

/** The body that stays put: cab frame, seats and chassis. */
function Shell() {
  return (
    <>
      <ellipse cx="585" cy="508" rx="520" ry="14" className="ute-shadow fill-ink/30" />
      <path d="M110 412 H1030 V438 H110 Z" className="fill-ink" />
      <path d="M444 262 L470 160 Q477 136 504 136 H692 Q714 136 729 153 L822 262 V425 H444 Z" className="fill-ink-2" />
      <path d="M470 160 Q477 136 504 136 H692 Q714 136 729 153 L738 163 H469 Z" className="fill-white" />
      <path d="M520 250 Q520 206 540 206 Q556 206 558 250 L562 350 H604 Q614 350 614 364 V388 H516 Z" className="fill-fg-muted" />
      <path d="M646 250 Q646 206 666 206 Q682 206 684 250 L688 350 H730 Q740 350 740 364 V388 H642 Z" className="fill-fg-muted" />
      <path d="M748 290 L770 262" className="fill-none stroke-white/50" strokeWidth="7" strokeLinecap="round" />
    </>
  );
}

export function Ute({ pulled, selected, onSelect }: UteProps) {
  const byId = Object.fromEntries(UTE_PARTS.map((part) => [part.id, part]));
  return (
    <svg viewBox="0 36 1200 568" className="ute w-full overflow-visible" data-pulled={pulled} role="group" aria-label="A ute in parts. Pick a part to see its tag.">
      <Shell />
      {(Object.keys(SHAPES) as UtePartId[]).map((id) => (
        <UtePartGroup key={id} part={byId[id]} selected={pulled && selected === id} onSelect={onSelect}>
          {SHAPES[id]}
        </UtePartGroup>
      ))}
    </svg>
  );
}
