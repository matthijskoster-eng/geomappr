import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/cn";

export interface CardProps extends ComponentPropsWithRef<"div"> {
  /** `raised` voor zwevende panelen (bijv. boven de kaart). */
  elevation?: "flat" | "raised";
  padding?: "none" | "sm" | "md" | "lg";
  /** Maak de hele kaart klikbaar via een link of knop erin (gebruik `CardLink`). */
  interactive?: boolean;
}

const paddings = { none: "", sm: "p-4", md: "p-6", lg: "p-8" };

/** Wit vlak met rand. Basis voor panelen, lesoverzichten en docentwidgets. */
export function Card({ elevation = "flat", padding = "md", interactive, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "relative rounded-lg border border-line bg-surface",
        elevation === "raised" ? "shadow-md" : "shadow-sm",
        paddings[padding],
        interactive &&
          "transition-shadow duration-[var(--duration-base)] hover:shadow-md has-[a:focus-visible,button:focus-visible]:outline-3 has-[a:focus-visible,button:focus-visible]:outline-focus has-[a:focus-visible,button:focus-visible]:outline-offset-2",
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: ComponentPropsWithRef<"div">) {
  return <div className={cn("mb-4 flex flex-col gap-1", className)} {...props} />;
}

export function CardFooter({ className, ...props }: ComponentPropsWithRef<"div">) {
  return <div className={cn("mt-6 flex flex-wrap items-center gap-3", className)} {...props} />;
}

/**
 * Link die via een pseudo-element de hele kaart klikbaar maakt,
 * zonder geneste interactieve elementen (beter voor schermlezers).
 */
export function CardLink({ className, ...props }: ComponentPropsWithRef<"a">) {
  return (
    <a
      className={cn(
        "font-semibold text-fg no-underline after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none",
        className,
      )}
      {...props}
    />
  );
}
