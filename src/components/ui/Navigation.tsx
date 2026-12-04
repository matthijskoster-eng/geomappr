"use client";

import { Menu, X } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { IconButton } from "./Button";
import { Logo } from "./Logo";

export interface NavItem {
  href: string;
  label: string;
  icon?: ReactNode;
}

export interface NavBarProps {
  items: NavItem[];
  /** Vertaalde labels. */
  labels: { home: string; nav: string; openMenu: string; closeMenu: string };
  /** Rechts in de balk, bijv. taalkeuze of accountmenu. */
  actions?: ReactNode;
}

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Hoofdnavigatie voor leerling- en docentomgeving. Vanaf tablet een
 * horizontale balk, op mobiel een uitklapmenu.
 */
export function NavBar({ items, labels, actions }: NavBarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();

  const linkClass = (active: boolean) =>
    cn(
      "inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-body font-medium no-underline transition-colors",
      active ? "bg-action-subtle text-action" : "text-fg-muted hover:bg-surface-sunken hover:text-fg",
    );

  return (
    <header className="sticky top-0 z-[var(--z-sticky)] border-b border-line bg-surface">
      <nav aria-label={labels.nav} className="mx-auto flex h-16 max-w-content items-center gap-6 px-4 tablet:px-6 desktop:px-10">
        <Link href="/" aria-label={labels.home} className="shrink-0 rounded-md no-underline">
          <Logo />
        </Link>

        <ul className="hidden flex-1 items-center gap-1 tablet:flex">
          {items.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link href={item.href} aria-current={active ? "page" : undefined} className={linkClass(active)}>
                  {item.icon && <span aria-hidden className="contents [&>svg]:size-4">{item.icon}</span>}
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex items-center gap-2 tablet:ml-0">
          {actions}
          <IconButton
            variant="ghost"
            className="tablet:hidden"
            label={open ? labels.closeMenu : labels.openMenu}
            aria-expanded={open}
            aria-controls={menuId}
            icon={open ? <X className="size-6" /> : <Menu className="size-6" />}
            onClick={() => setOpen((v) => !v)}
          />
        </div>
      </nav>

      <ul id={menuId} hidden={!open} className="flex flex-col gap-1 border-t border-line px-4 py-3 tablet:hidden">
        {items.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(linkClass(active), "w-full")}
                onClick={() => setOpen(false)}
              >
                {item.icon && <span aria-hidden className="contents [&>svg]:size-5">{item.icon}</span>}
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </header>
  );
}
