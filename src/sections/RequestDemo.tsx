import { Check } from "lucide-react";
import { DemoRequestForm } from "@/components/marketing/DemoRequestForm";
import { Container } from "@/components/ui/container";
import { DEMO_PROMISES } from "@/constants/gettingStarted";

export function RequestDemo() {
  return (
    <section id="demo" className="bg-accent py-20 text-ink sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <h2 className="font-display text-4xl leading-none font-bold tracking-tight text-balance sm:text-6xl">
            See it with parts like yours
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed">
            Tell us what you sell and what is slowing you down. We will show you how Parts Manager would handle it.
          </p>
          <ul className="mt-8 space-y-3">
            {DEMO_PROMISES.map((item) => (
              <li key={item} className="flex items-center gap-3 text-lg font-semibold">
                <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-bg p-6 shadow-card sm:p-8">
          <DemoRequestForm />
        </div>
      </Container>
    </section>
  );
}
