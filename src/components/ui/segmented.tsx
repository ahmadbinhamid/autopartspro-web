import { cn } from "@/lib/cn";

interface SegmentedProps<T extends string> {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

/** One-of-many switch for dark bands. */
export function Segmented<T extends string>({ label, options, value, onChange }: SegmentedProps<T>) {
  return (
    <div role="group" aria-label={label} className="grid grid-cols-2 gap-1 rounded-full bg-ink-2 p-1 sm:inline-grid">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={cn(
            "h-11 cursor-pointer rounded-full px-5 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
            option.value === value ? "bg-accent text-accent-fg" : "text-ink-muted hover:text-white",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
