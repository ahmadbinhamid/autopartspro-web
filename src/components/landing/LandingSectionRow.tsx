import { Check } from "lucide-react";
import { JourneyScene } from "@/components/journey/JourneyScene";
import { cn } from "@/lib/cn";
import type { LandingSection } from "@/types/marketing";

/** One topic, with a picture beside it when there is something to show. */
export function LandingSectionRow({ section, flipped }: { section: LandingSection; flipped: boolean }) {
  return (
    <section className={cn("grid gap-8 lg:gap-16", section.scene && "lg:grid-cols-2 lg:items-center")}>
      <div className={cn("max-w-2xl", flipped && section.scene && "lg:order-2")}>
        <h2 className="font-display text-3xl font-bold tracking-tight text-balance text-fg sm:text-4xl">{section.heading}</h2>
        {section.body.map((paragraph) => (
          <p key={paragraph} className="mt-4 text-lg leading-relaxed text-fg-muted">
            {paragraph}
          </p>
        ))}
        {section.points ? (
          <ul className="mt-5 space-y-2.5">
            {section.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-base font-medium text-fg">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent-strong" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      {section.scene ? <JourneyScene step={section.scene} /> : null}
    </section>
  );
}
