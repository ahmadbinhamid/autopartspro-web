import { ArrowRight } from "lucide-react";
import { JourneyScene } from "@/components/journey/JourneyScene";
import { LandingSectionRow } from "@/components/landing/LandingSectionRow";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { LANDING_PAGES } from "@/constants/landingPages";
import { RequestDemo } from "@/sections/RequestDemo";
import type { LandingPageContent } from "@/types/marketing";

export function LandingPage({ page }: { page: LandingPageContent }) {
  const others = LANDING_PAGES.filter((other) => other.path !== page.path);

  return (
    <>
      <section className="bg-ink pt-28 pb-16 text-white sm:pt-32 sm:pb-20">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-ink-muted">
              <a href="/" className="underline underline-offset-4 hover:text-white">
                Home
              </a>{" "}
              / <span aria-current="page">{page.navLabel}</span>
            </nav>
            <h1 className="mt-5 font-display text-4xl leading-none font-bold tracking-tight text-balance sm:text-6xl">{page.heading}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted">{page.intro}</p>
            <ButtonLink href="#demo" variant="accent" className="mt-8">
              Request a demo
              <ArrowRight className="h-5 w-5" />
            </ButtonLink>
          </div>
          <JourneyScene step={page.scene} />
        </Container>
      </section>

      <Container className="space-y-20 py-20 sm:space-y-28 sm:py-28">
        {page.sections.map((section, index) => (
          <LandingSectionRow key={section.heading} section={section} flipped={index % 2 === 1} />
        ))}
        <p className="text-sm text-fg-muted">Pictures use sample parts, prices and orders.</p>
      </Container>

      <section className="bg-bg-2 py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
          <SectionHeading title="Common questions" />
          <FaqAccordion items={page.faqs} />
        </Container>
      </section>

      <nav aria-label="Related pages" className="py-16">
        <Container>
          <h2 className="font-display text-2xl font-bold text-fg">Keep reading</h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-3">
            {others.map((other) => (
              <li key={other.path} className="border-t border-ink pt-4">
                <a href={other.path} className="text-lg font-semibold text-fg underline-offset-4 hover:underline">
                  {other.heading}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <RequestDemo />
    </>
  );
}
