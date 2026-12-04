import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/cn";

type Variant = "body" | "small" | "caption";
type Tone = "default" | "muted" | "inverse" | "success" | "error" | "warning";

const variantClass: Record<Variant, string> = {
  body: "text-body",
  small: "text-small",
  caption: "text-caption",
};

const toneClass: Record<Tone, string> = {
  default: "text-fg",
  muted: "text-fg-muted",
  inverse: "text-fg-inverse",
  success: "text-success-fg",
  error: "text-error-fg",
  warning: "text-warning-fg",
};

export type TextProps<T extends ElementType = "p"> = {
  as?: T;
  variant?: Variant;
  tone?: Tone;
  weight?: "regular" | "medium" | "semibold";
} & Omit<ComponentPropsWithoutRef<T>, "as">;

const weightClass = {
  regular: "font-regular",
  medium: "font-medium",
  semibold: "font-semibold",
} as const;

/** Lopende tekst volgens de typeschaal (Body 16 · Small 14 · Caption 12). */
export function Text<T extends ElementType = "p">({
  as,
  variant = "body",
  tone = "default",
  weight = "regular",
  className,
  ...props
}: TextProps<T>) {
  const Tag: ElementType = as ?? "p";
  return (
    <Tag
      className={cn(
        variantClass[variant],
        toneClass[tone],
        weightClass[weight],
        className,
      )}
      {...props}
    />
  );
}
