import { cn } from "@/lib/cn";

export interface ProgressBarProps {
  /** Huidige waarde. */
  value: number;
  max?: number;
  /** Toegankelijke naam, bijv. "Voortgang quiz". */
  label: string;
  /** Zichtbare waardetekst, bijv. "7 van 20". Ook gebruikt als aria-valuetext. */
  valueText?: string;
  showLabel?: boolean;
  tone?: "action" | "success" | "accent";
  size?: "sm" | "md";
  className?: string;
}

const fills = { action: "bg-action", success: "bg-success", accent: "bg-teal-400" };

/** Horizontale voortgangsbalk met role="progressbar". */
export function ProgressBar({
  value,
  max = 100,
  label,
  valueText,
  showLabel = true,
  tone = "action",
  size = "md",
  className,
}: ProgressBarProps) {
  const clamped = Math.min(Math.max(value, 0), max);
  const pct = max > 0 ? (clamped / max) * 100 : 0;
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {showLabel && (
        <div className="flex items-baseline justify-between gap-4 text-small">
          <span className="font-semibold text-fg">{label}</span>
          {valueText && <span className="text-fg-muted tabular-nums">{valueText}</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={clamped}
        aria-valuetext={valueText}
        className={cn(
          "w-full overflow-hidden rounded-full bg-surface-sunken outline outline-1 -outline-offset-1 outline-line",
          size === "sm" ? "h-1.5" : "h-2.5",
        )}
      >
        <div
          className={cn("h-full rounded-full transition-[width] duration-[var(--duration-base)]", fills[tone])}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
