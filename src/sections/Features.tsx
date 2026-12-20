import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FEATURE_GROUPS } from "@/constants/featureGroups";

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <Container>
        <SectionHeading title="Everything it does" description="One login instead of a spreadsheet, a till, a website builder and an email tool." />

        <div className="mt-12">
          {FEATURE_GROUPS.map((group) => (
            <div key={group.title} className="grid gap-6 border-t border-ink py-8 lg:grid-cols-[1fr_2.4fr] lg:gap-12">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-fg">{group.title}</h3>
                <p className="mt-2 text-base text-fg-muted">{group.summary}</p>
              </div>
              <dl className="grid gap-x-12 gap-y-6 sm:grid-cols-2">
                {group.features.map((feature) => (
                  <div key={feature.name}>
                    <dt className="text-lg font-bold text-fg">{feature.name}</dt>
                    <dd className="mt-1 text-base leading-relaxed text-fg-muted">{feature.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
