// src/components/hero/UtePartGroup.tsx
// One selectable piece of the ute that slides out when pulled apart.
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import type { UtePart } from "@/types/marketing";

interface UtePartGroupProps {
  part: UtePart;
  selected: boolean;
  onSelect: (id: UtePart["id"]) => void;
  children: ReactNode;
}

export function UtePartGroup({ part, selected, onSelect, children }: UtePartGroupProps) {
  const [dx, dy] = part.offset;

  function onKeyDown(e: KeyboardEvent) {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    onSelect(part.id);
  }

  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`${part.name}, ${part.price}`}
      aria-pressed={selected}
      className="ute-part"
      style={{ "--dx": `${dx}px`, "--dy": `${dy}px` } as CSSProperties}
      onClick={() => onSelect(part.id)}
      onKeyDown={onKeyDown}
    >
      {children}
    </g>
  );
}
