import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type Level = 1 | 2 | 3 | 4;

const sizeClass: Record<Level, string> = {
  1: "text-h1",
  2: "text-h2",
  3: "text-h3",
  4: "text-h4",
};

export interface HeadingProps extends ComponentPropsWithoutRef<"h1"> {
  /** Semantisch niveau (h1–h4). Bepaalt de documentstructuur. */
  level: Level;
  /** Visuele grootte, als die afwijkt van het niveau. */
  size?: Level;
}

/**
 * Kop volgens de GeoMappr-typeschaal. Niveau en grootte zijn los te kiezen,
 * zodat de koppenstructuur voor schermlezers klopt los van de vormgeving.
 */
export function Heading({ level, size, className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className={cn(sizeClass[size ?? level], "text-fg", className)}
      {...props}
    />
  );
}
