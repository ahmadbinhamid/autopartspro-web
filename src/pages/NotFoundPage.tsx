import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function NotFoundPage() {
  return (
    <section className="bg-accent pt-40 pb-28 text-ink">
      <Container>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">This part is not on the shelf</h1>
        <p className="mt-5 max-w-xl text-lg">We could not find the page you were after. It may have moved.</p>
        <ButtonLink href="/" className="mt-8">
          Back to the home page
        </ButtonLink>
      </Container>
    </section>
  );
}
