import { cn } from "@/lib/cn";

/** Eerste focusbare link: springt naar de hoofdinhoud (WCAG 2.4.1). */
export function SkipLink({ label, targetId = "main" }: { label: string; targetId?: string }) {
  return (
    <a
      href={`#${targetId}`}
      className={cn(
        "sr-only-focusable fixed top-2 left-2 z-[var(--z-tooltip)]",
        "rounded-md bg-surface px-4 py-2 text-small font-semibold text-fg shadow-md",
      )}
    >
      {label}
    </a>
  );
}
