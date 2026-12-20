import { DoubleSale } from "@/sections/DoubleSale";
import { Faq } from "@/sections/Faq";
import { Features } from "@/sections/Features";
import { GettingStarted } from "@/sections/GettingStarted";
import { Hero } from "@/sections/Hero";
import { HowItWorks } from "@/sections/HowItWorks";
import { RequestDemo } from "@/sections/RequestDemo";
import { WhoItsFor } from "@/sections/WhoItsFor";

export function HomePage() {
  return (
    <>
      <Hero />
      <DoubleSale />
      <WhoItsFor />
      <HowItWorks />
      <Features />
      <GettingStarted />
      <Faq />
      <RequestDemo />
    </>
  );
}
