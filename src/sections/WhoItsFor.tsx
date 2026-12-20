import { useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { AudienceScene } from "@/components/audience/AudienceScene";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { AUDIENCES, NOT_FOR } from "@/constants/audiences";
import { cn } from "@/lib/cn";
import type { AudienceKey } from "@/types/marketing";

export function WhoItsFor() {
  const [active, setActive] = useState<AudienceKey>("wrecker");
  const audience = AUDIENCES.find((a) => a.key === active)!;

  return (
    <section id="who-its-for" className="py-20 sm:py-28">
      <Container>
        <SectionHeading title="Is it right for your business?" description="Pick the one that sounds most like you." />

        <div role="group" aria-label="Type of business" className="mt-8 flex flex-wrap gap-2">
          {AUDIENCES.map((a) => (
            <button
              key={a.key}
              type="button"
              aria-pressed={a.key === active}
              onClick={() => setActive(a.key)}
              className={cn(
                "h-12 cursor-pointer rounded-full border px-5 text-base font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                a.key === active ? "border-ink bg-ink text-white" : "border-border text-fg hover:border-ink",
              )}
            >
              {a.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid overflow-hidden rounded-2xl bg-bg-2 lg:grid-cols-[1fr_1.35fr]">
          <div className="flex flex-col justify-between gap-8 bg-bg-3 p-6 sm:p-10">
            <p className="text-xl leading-snug font-semibold text-fg sm:text-2xl">{audience.intro}</p>
            <AudienceScene audience={active} />
          </div>
          <div key={active} className="pop-in flex flex-col justify-center px-6 pb-8 sm:px-10">
            <dl className="divide-y divide-border">
              {audience.changes.map(({ today, after }) => (
                <div key={today} className="grid gap-2 py-6 sm:grid-cols-[1fr_auto_1.2fr] sm:items-center sm:gap-5">
                  <dt className="text-base text-fg-muted">
                    <span className="sr-only">Today: </span>
                    {today}
                  </dt>
                  <ArrowRight className="hidden h-5 w-5 text-accent-strong sm:block" aria-hidden="true" />
                  <dd className="text-lg font-semibold text-fg">
                    <span className="sr-only">With Parts Manager: </span>
                    {after}
                  </dd>
                </div>
              ))}
            </dl>
            <a href={audience.guide.path} className="mt-2 inline-flex items-center gap-2 text-base font-semibold text-fg underline underline-offset-4 hover:text-accent-strong">
              {audience.guide.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-[auto_1fr] sm:gap-10">
          <p className="text-lg font-bold text-fg">It is not for</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {NOT_FOR.map((item) => (
              <li key={item} className="flex items-center gap-2 text-base text-fg-muted">
                <X className="h-4 w-4 shrink-0 text-danger" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
