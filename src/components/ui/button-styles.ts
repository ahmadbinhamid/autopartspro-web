import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "accent" | "secondary" | "ghost" | "outline" | "outlineInverted";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "relative inline-flex items-center justify-center gap-2 overflow-hidden font-semibold tracking-tight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-white hover:bg-ink-2",
  accent: "bg-accent text-accent-fg hover:brightness-110",
  secondary: "border border-border bg-bg text-fg hover:bg-bg-2",
  ghost: "bg-transparent text-fg hover:bg-bg-2",
  outline: "border border-ink/40 bg-transparent text-ink hover:border-ink hover:bg-ink/5",
  outlineInverted: "border border-ink-muted/40 bg-transparent text-white hover:border-ink-muted hover:bg-ink-2",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-11 rounded-full px-5 text-sm",
  md: "h-12 rounded-full px-7 text-base",
  lg: "h-14 rounded-full px-9 text-base",
};

export function buttonClassName({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  return cn(base, variants[variant], sizes[size], className);
}
