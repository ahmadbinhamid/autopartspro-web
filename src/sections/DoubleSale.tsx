import { RotateCcw } from "lucide-react";
import { Alternator } from "@/components/doubleSale/Alternator";
import { SaleStoryPanel } from "@/components/doubleSale/SaleStoryPanel";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SALE_MODES, SALE_SETUP_CAPTION, SALE_STORY } from "@/constants/doubleSale";
import { useDoubleSaleStory } from "@/hooks/useDoubleSaleStory";
import { useInView } from "@/hooks/useInView";

export function DoubleSale() {
  const [ref, inView] = useInView();
  const { step, finished, replay } = useDoubleSaleStory(inView);

  return (
    <section id="the-problem" className="bg-ink py-20 text-white sm:py-28">
      <Container>
        <SectionHeading
          inverted
          title="One part, two buyers. Now what?"
          description="Used parts are usually one of a kind. If eBay, your website and your counter do not talk to each other, sooner or later you sell the same part twice."
        />

        <div className="mt-10 flex items-center gap-5">
          <Alternator className="w-24 shrink-0 sm:w-28" />
          <p className="text-lg font-semibold sm:text-xl">{SALE_SETUP_CAPTION}</p>
        </div>

        <div ref={ref} className="mt-8 grid gap-6 lg:grid-cols-2">
          {SALE_MODES.map(({ value, label, ok }) => {
            const story = SALE_STORY[value];
            return <SaleStoryPanel key={value} label={label} ok={ok} step={story[Math.min(step, story.length - 1)]} />;
          })}
        </div>

        <div className="mt-6 flex min-h-11 justify-end">
          {finished ? (
            <Button type="button" variant="outlineInverted" size="sm" onClick={replay}>
              <RotateCcw className="h-4 w-4" />
              Play again
            </Button>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
