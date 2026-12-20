import { RotateCcw } from "lucide-react";
import { Alternator } from "@/components/doubleSale/Alternator";
import { SaleLane } from "@/components/doubleSale/SaleLane";
import { Container } from "@/components/ui/container";
import { Segmented } from "@/components/ui/segmented";
import { SectionHeading } from "@/components/ui/section-heading";
import { SALE_MODES } from "@/constants/doubleSale";
import { useDoubleSaleStory } from "@/hooks/useDoubleSaleStory";
import { useInView } from "@/hooks/useInView";

const LANES = [
  { key: "ebay", name: "eBay" },
  { key: "website", name: "Your website" },
  { key: "counter", name: "Your counter" },
] as const;

export function DoubleSale() {
  const [ref, inView] = useInView();
  const { mode, finished, current, play } = useDoubleSaleStory(inView);

  return (
    <section id="the-problem" className="bg-ink py-20 text-white sm:py-28">
      <Container>
        <SectionHeading
          inverted
          title="One part, two buyers. Now what?"
          description="Used parts are usually one of a kind. If eBay, your website and your counter do not talk to each other, sooner or later you sell the same part twice."
        />
        <div className="mt-10">
          <Segmented label="Choose a setup" options={SALE_MODES} value={mode} onChange={play} />
        </div>

        <div ref={ref} className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:items-center lg:gap-16">
          <Alternator className="mx-auto max-w-64 lg:max-w-sm" />
          <ul className="space-y-3">
            {LANES.map(({ key, name }) => (
              <SaleLane key={key} channel={key} name={name} state={current.lanes[key]} />
            ))}
          </ul>
        </div>

        <div className="mt-8 flex min-h-20 flex-wrap items-center justify-between gap-4">
          <p aria-live="polite" className="max-w-3xl text-xl leading-snug font-semibold sm:text-2xl">
            {current.caption}
          </p>
          {finished ? (
            <button
              type="button"
              onClick={() => play(mode)}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-white/30 px-5 text-sm font-semibold hover:bg-white/10"
            >
              <RotateCcw className="h-4 w-4" />
              Play again
            </button>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
