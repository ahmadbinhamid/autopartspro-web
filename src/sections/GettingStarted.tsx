import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { GETTING_STARTED } from "@/constants/gettingStarted";

export function GettingStarted() {
  return (
    <section id="getting-started" className="bg-ink py-20 sm:py-28">
      <Container>
        <SectionHeading inverted title="What happens after you ask for a demo" />
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {GETTING_STARTED.map((step) => (
            <li key={step.title} className="border-t-4 border-accent pt-5">
              <h3 className="font-display text-2xl font-bold text-white">{step.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
