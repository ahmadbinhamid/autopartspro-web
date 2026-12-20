import { cn } from "@/lib/cn";

export const APP_NAME = "Parts Manager";

// Same lockup as the dashboard's AppLogoMark; the wordmark stays real text.
export function Logo({ className, wordmarkClassName }: { className?: string; wordmarkClassName?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <img src="/branding/logo-mark.png" alt="" className="h-9 w-auto shrink-0" />
      <span className={cn("font-display text-xl font-bold tracking-tight text-fg", wordmarkClassName)}>
        Parts<span className="text-accent-strong">Manager</span>
      </span>
    </div>
  );
}
