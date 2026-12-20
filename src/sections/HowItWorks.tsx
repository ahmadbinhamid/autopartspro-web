import { Check } from "lucide-react";
import { JourneyScene } from "@/components/journey/JourneyScene";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { JOURNEY_STEPS } from "@/constants/journey";
import { useActiveStep } from "@/hooks/useActiveStep";
import { cn } from "@/lib/cn";

export function HowItWorks() {
  const { refs, active } = useActiveStep<HTMLLIElement>();

  return (
    <section id="how-it-works" className="bg-bg-2 py-20 sm:py-28">
      <Container>
        <SectionHeading
          title="Follow one headlight"
          description="From a car in the yard to a customer who comes back. This is what changes when you use Parts Manager."
        />

        <div className="mt-12 lg:grid lg:grid-cols-2 lg:gap-16">
          <ol className="space-y-16 lg:space-y-0">
            {JOURNEY_STEPS.map((step, index) => (
              <li
                key={step.key}
                ref={(el) => {
                  refs.current[index] = el;
                }}
                className={cn(
                  "transition-opacity duration-500 lg:flex lg:min-h-[70svh] lg:flex-col lg:justify-center",
                  active !== index && "lg:opacity-40",
                )}
              >
                <h3 className="font-display text-2xl font-bold tracking-tight text-fg sm:text-4xl">{step.title}</h3>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-fg-muted">{step.body}</p>
                <ul className="mt-5 space-y-2.5">
                  {step.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-base font-medium text-fg">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent-strong" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <JourneyScene step={step.key} className="mt-7 lg:hidden" />
              </li>
            ))}
          </ol>

          <div className="hidden lg:block">
            <JourneyScene step={JOURNEY_STEPS[active].key} className="sticky top-28 h-[calc(100svh-9rem)] max-h-160" />
          </div>
        </div>
        <p className="mt-8 text-sm text-fg-muted">Sample parts, prices and orders.</p>
      </Container>
    </section>
  );
}
