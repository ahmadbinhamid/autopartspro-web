import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  title: string;
  description?: string;
  /** On dark bands the text flips to light. */
  inverted?: boolean;
  className?: string;
}

export function SectionHeading({ title, description, inverted = false, className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <h2 className={cn("font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl", inverted ? "text-white" : "text-fg")}>
        {title}
      </h2>
      {description ? (
        <p className={cn("mt-4 max-w-2xl text-lg leading-relaxed", inverted ? "text-ink-muted" : "text-fg-muted")}>{description}</p>
      ) : null}
    </div>
  );
}
