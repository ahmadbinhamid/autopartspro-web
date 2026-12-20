import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FAQ_ITEMS } from "@/constants/faq";

export function Faq() {
  return (
    <section id="faq" className="py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
        <SectionHeading title="Questions people ask first" />
        <FaqAccordion items={FAQ_ITEMS} />
      </Container>
    </section>
  );
}
