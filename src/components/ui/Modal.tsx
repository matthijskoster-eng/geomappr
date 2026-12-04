"use client";

import { Dialog } from "radix-ui";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { IconButton } from "./Button";

export interface ModalProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Element dat de modal opent (wordt `asChild`). */
  trigger?: ReactNode;
  title: string;
  description?: string;
  /** Vertaald label voor de sluitknop. */
  closeLabel: string;
  /** Knoppen onderaan, bijv. annuleren + bevestigen. */
  footer?: ReactNode;
  size?: "sm" | "md" | "lg";
  children?: ReactNode;
}

const widths = { sm: "max-w-sm", md: "max-w-lg", lg: "max-w-2xl" };

/**
 * Toegankelijke dialoog (Radix): focus blijft binnen de modal, Esc sluit,
 * focus keert terug naar de trigger. Op mobiel schuift hij als sheet van onderen.
 */
export function Modal({
  open,
  defaultOpen,
  onOpenChange,
  trigger,
  title,
  description,
  closeLabel,
  footer,
  size = "md",
  children,
}: ModalProps) {
  return (
    <Dialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[var(--z-overlay)] bg-overlay" />
        <Dialog.Content
          className={cn(
            "fixed z-[var(--z-modal)] flex max-h-[90dvh] w-full flex-col bg-surface shadow-lg focus:outline-none",
            // Mobiel: sheet onderaan. Vanaf tablet: gecentreerd.
            "inset-x-0 bottom-0 rounded-t-xl",
            "tablet:inset-auto tablet:top-1/2 tablet:left-1/2 tablet:-translate-x-1/2 tablet:-translate-y-1/2 tablet:rounded-xl",
            widths[size],
          )}
          {...(description ? {} : { "aria-describedby": undefined })}
        >
          <div className="flex items-start justify-between gap-4 px-6 pt-6">
            <div className="flex flex-col gap-1">
              <Dialog.Title className="text-h3 text-fg">{title}</Dialog.Title>
              {description && (
                <Dialog.Description className="text-body text-fg-muted">{description}</Dialog.Description>
              )}
            </div>
            <Dialog.Close asChild>
              <IconButton variant="ghost" size="sm" label={closeLabel} icon={<X className="size-5" />} className="-mt-1 -mr-2 text-fg-muted" />
            </Dialog.Close>
          </div>
          {children && <div className="overflow-y-auto px-6 py-4 text-body text-fg">{children}</div>}
          {footer && (
            <div className="flex flex-col-reverse gap-3 border-t border-line px-6 py-4 tablet:flex-row tablet:justify-end">
              {footer}
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** Sluit de omringende modal; gebruik rond een knop in de footer. */
export const ModalClose = Dialog.Close;
