"use client";

import { DropdownMenu } from "radix-ui";
import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const panel =
  "z-[var(--z-dropdown)] min-w-48 overflow-hidden rounded-lg border border-line bg-surface p-1 shadow-md";
const item =
  "relative flex min-h-11 cursor-pointer select-none items-center gap-2 rounded-md px-3 text-body text-fg outline-none " +
  "data-[highlighted]:bg-action-subtle data-[disabled]:cursor-not-allowed data-[disabled]:text-disabled-fg";

export interface DropdownProps {
  /** Element dat het menu opent, meestal een Button. */
  trigger: ReactNode;
  children: ReactNode;
  align?: "start" | "center" | "end";
}

/**
 * Menu met acties of keuzes (Radix DropdownMenu): pijltjestoetsen, typeahead,
 * Esc en focusbeheer werken zonder extra code.
 */
export function Dropdown({ trigger, children, align = "start" }: DropdownProps) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>{trigger}</DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content align={align} sideOffset={6} collisionPadding={8} className={panel}>
          {children}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

export function DropdownItem({
  icon,
  className,
  children,
  tone = "default",
  ...props
}: DropdownMenu.DropdownMenuItemProps & { icon?: ReactNode; tone?: "default" | "danger" }) {
  return (
    <DropdownMenu.Item className={cn(item, tone === "danger" && "text-error-fg", className)} {...props}>
      {icon && <span aria-hidden className="contents [&>svg]:size-4">{icon}</span>}
      {children}
    </DropdownMenu.Item>
  );
}

/** Enkelvoudige keuze, bijv. taal of regio. */
export function DropdownRadioGroup(props: DropdownMenu.DropdownMenuRadioGroupProps) {
  return <DropdownMenu.RadioGroup {...props} />;
}

export function DropdownRadioItem({ className, children, ...props }: DropdownMenu.DropdownMenuRadioItemProps) {
  return (
    <DropdownMenu.RadioItem className={cn(item, "pl-9", className)} {...props}>
      <DropdownMenu.ItemIndicator className="absolute left-3 inline-flex">
        <Check aria-hidden className="size-4 text-action" />
      </DropdownMenu.ItemIndicator>
      {children}
    </DropdownMenu.RadioItem>
  );
}

export function DropdownLabel({ className, ...props }: DropdownMenu.DropdownMenuLabelProps) {
  return <DropdownMenu.Label className={cn("px-3 pt-2 pb-1 text-caption font-semibold text-fg-muted", className)} {...props} />;
}

export function DropdownSeparator() {
  return <DropdownMenu.Separator className="my-1 h-px bg-line" />;
}
