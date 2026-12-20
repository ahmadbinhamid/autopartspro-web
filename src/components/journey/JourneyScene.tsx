// src/components/journey/JourneyScene.tsx
// Picks the picture for one step of the part's journey.
import type { ComponentType } from "react";
import { AddScene } from "@/components/journey/AddScene";
import { FindScene } from "@/components/journey/FindScene";
import { ListScene } from "@/components/journey/ListScene";
import { ReturnScene } from "@/components/journey/ReturnScene";
import { SoldScene } from "@/components/journey/SoldScene";
import { TagScene } from "@/components/journey/TagScene";
import { cn } from "@/lib/cn";
import type { JourneyKey } from "@/types/marketing";

const SCENES: Record<JourneyKey, ComponentType> = {
  add: AddScene,
  tag: TagScene,
  list: ListScene,
  find: FindScene,
  sold: SoldScene,
  return: ReturnScene,
};

export function JourneyScene({ step, className }: { step: JourneyKey; className?: string }) {
  const Scene = SCENES[step];
  return (
    <div className={cn("flex items-center rounded-2xl bg-accent p-5 sm:p-10", className)}>
      <div key={step} className="pop-in w-full">
        <Scene />
      </div>
    </div>
  );
}
