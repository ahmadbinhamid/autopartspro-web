import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { PartTag } from "@/components/hero/PartTag";
import { Ute } from "@/components/hero/Ute";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { DEMO_HREF } from "@/constants/nav";
import { DEFAULT_UTE_PART, UTE_PARTS } from "@/constants/uteParts";
import { cn } from "@/lib/cn";
import type { UtePartId } from "@/types/marketing";

const PULL_DELAY_MS = 900;

export function Hero() {
  const [pulled, setPulled] = useState(false);
  const [selected, setSelected] = useState<UtePartId>(DEFAULT_UTE_PART);
  const part = UTE_PARTS.find((p) => p.id === selected)!;

  useEffect(() => {
    const timer = window.setTimeout(() => setPulled(true), PULL_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  function select(id: UtePartId) {
    setSelected(id);
    setPulled(true);
  }

  return (
    <section id="top" className="overflow-hidden bg-accent pt-24 pb-10 text-ink lg:pt-28">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
          <div>
            <h1>
              <span className="block text-base font-semibold">Software for wreckers and car parts sellers</span>{" "}
              <span className="mt-3 block font-display text-4xl leading-none font-bold tracking-tight text-balance sm:text-6xl">
                Every part you own, for sale everywhere, sold only once.
              </span>
            </h1>
          </div>
          <div>
            <p className="text-lg leading-relaxed">
              Parts Manager keeps your stock, eBay, Google, website and counter sales in one system, so you
              always know what you have and where it is. Use it on the web or in the mobile app.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <ButtonLink href={DEMO_HREF}>
                Request a demo
                <ArrowRight className="h-5 w-5" />
              </ButtonLink>
              <ButtonLink href="#who-its-for" variant="outline">
                Is it right for me?
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="relative mt-6">
          <Ute pulled={pulled} selected={selected} onSelect={select} />
          <div className={cn("mt-2 transition-opacity duration-500 lg:absolute lg:top-2 lg:left-0 lg:mt-0", !pulled && "lg:invisible lg:opacity-0")}>
            <PartTag part={part} />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm">Pick any part to see its tag. Sample parts and prices.</p>
          <Button variant="outline" size="sm" onClick={() => setPulled((v) => !v)}>
            {pulled ? "Put it back together" : "Pull it apart"}
          </Button>
        </div>
      </Container>
    </section>
  );
}
