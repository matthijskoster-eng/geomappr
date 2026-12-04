import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BadgeTone = "neutral" | "info" | "success" | "error" | "warning" | "accent" | "highlight";

const tones: Record<BadgeTone, string> = {
  neutral: "bg-surface-sunken text-fg",
  info: "bg-info-subtle text-info-fg",
  success: "bg-success-subtle text-success-fg",
  error: "bg-error-subtle text-error-fg",
  warning: "bg-warning-subtle text-warning-fg",
  accent: "bg-surface-accent text-fg-on-accent",
  highlight: "bg-surface-highlight text-fg-on-accent",
};

export interface BadgeProps extends ComponentPropsWithRef<"span"> {
  tone?: BadgeTone;
  icon?: ReactNode;
}

/** Klein label voor status, niveau of categorie. Altijd met tekst, nooit alleen kleur. */
export function Badge({ tone = "neutral", icon, className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-sm px-2 py-0.5 text-caption font-semibold",
        tones[tone],
        className,
      )}
      {...props}
    >
      {icon && <span aria-hidden className="contents [&>svg]:size-3.5">{icon}</span>}
      {children}
    </span>
  );
}
