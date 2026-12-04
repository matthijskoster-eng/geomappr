"use client";

import { Tooltip as RadixTooltip } from "radix-ui";
import type { ReactNode } from "react";

/** Plaats één keer hoog in de boom (staat in de locale-layout). */
export function TooltipProvider({ children }: { children: ReactNode }) {
  return (
    <RadixTooltip.Provider delayDuration={300} skipDelayDuration={200}>
      {children}
    </RadixTooltip.Provider>
  );
}

export interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  side?: "top" | "right" | "bottom" | "left";
}

/**
 * Korte aanvullende uitleg bij hover én toetsenbordfocus. Blijft zichtbaar
 * zolang de muis erop staat en sluit met Esc (WCAG 1.4.13).
 * Niet gebruiken voor essentiële informatie: op touch is een tooltip lastig te bereiken.
 */
export function Tooltip({ content, children, side = "top" }: TooltipProps) {
  return (
    <RadixTooltip.Root>
      <RadixTooltip.Trigger asChild>{children}</RadixTooltip.Trigger>
      <RadixTooltip.Portal>
        <RadixTooltip.Content
          side={side}
          sideOffset={6}
          collisionPadding={8}
          className="z-[var(--z-tooltip)] max-w-64 rounded-md bg-surface-inverse px-3 py-1.5 text-small text-fg-inverse shadow-md"
        >
          {content}
          <RadixTooltip.Arrow className="fill-navy-900" />
        </RadixTooltip.Content>
      </RadixTooltip.Portal>
    </RadixTooltip.Root>
  );
}
