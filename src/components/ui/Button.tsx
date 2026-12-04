import { Slot } from "radix-ui";
import { Loader2 } from "lucide-react";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md font-semibold whitespace-nowrap select-none " +
  "transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] " +
  "disabled:cursor-not-allowed aria-disabled:cursor-not-allowed [&_svg]:shrink-0";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-action text-action-fg hover:bg-action-hover active:bg-action-active " +
    "disabled:bg-disabled disabled:text-disabled-fg",
  secondary:
    "border border-line-strong bg-surface text-fg hover:bg-action-subtle active:bg-action-subtle-hover " +
    "disabled:border-line disabled:bg-surface disabled:text-disabled-fg",
  ghost:
    "bg-transparent text-action hover:bg-action-subtle active:bg-action-subtle-hover disabled:text-disabled-fg",
  danger:
    "bg-error-600 text-fg-inverse hover:bg-error-700 active:bg-error-700 disabled:bg-disabled disabled:text-disabled-fg",
};

// Hoogtes: sm 36px (alleen in dichte docentweergaven), md 44px (standaard tikdoel), lg 52px.
const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-small",
  md: "h-11 px-4 text-body",
  lg: "h-13 px-6 text-body",
};

const iconOnlySizes: Record<ButtonSize, string> = {
  sm: "size-9 text-small",
  md: "size-11 text-body",
  lg: "size-13 text-body",
};

export interface ButtonProps extends ComponentPropsWithRef<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Icoon vóór het label. */
  iconStart?: ReactNode;
  /** Icoon na het label. */
  iconEnd?: ReactNode;
  /** Toont een spinner en blokkeert de knop. Geef `loadingLabel` mee voor schermlezers. */
  loading?: boolean;
  loadingLabel?: string;
  /** Rendert het kind (bijv. een Link) met knopstijl. */
  asChild?: boolean;
  fullWidth?: boolean;
  /** Vierkant, zonder horizontale padding. Gebruik `IconButton`. */
  iconOnly?: boolean;
}

export function buttonClasses({
  variant = "primary",
  size = "md",
  fullWidth,
  iconOnly,
}: Pick<ButtonProps, "variant" | "size" | "fullWidth" | "iconOnly"> = {}) {
  return cn(base, variants[variant], iconOnly ? iconOnlySizes[size] : sizes[size], fullWidth && "w-full");
}

/** Knop in vier varianten. Labels komen altijd van buiten (i18n). */
export function Button({
  variant,
  size,
  iconStart,
  iconEnd,
  loading = false,
  loadingLabel,
  asChild = false,
  fullWidth,
  iconOnly,
  className,
  children,
  disabled,
  type,
  ...props
}: ButtonProps) {
  const classes = cn(buttonClasses({ variant, size, fullWidth, iconOnly }), className);

  if (asChild) {
    return (
      <Slot.Root className={classes} {...props}>
        {children}
      </Slot.Root>
    );
  }

  return (
    <button
      type={type ?? "button"}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <Loader2 aria-hidden className="size-4 animate-spin" />
      ) : (
        iconStart && <span aria-hidden className="contents">{iconStart}</span>
      )}
      {children}
      {loading && loadingLabel && <span className="sr-only">{` ${loadingLabel}`}</span>}
      {!loading && iconEnd && <span aria-hidden className="contents">{iconEnd}</span>}
    </button>
  );
}

export interface IconButtonProps extends Omit<ButtonProps, "iconStart" | "iconEnd" | "children" | "fullWidth" | "iconOnly"> {
  /** Verplicht toegankelijk label, want er is geen zichtbare tekst. */
  label: string;
  icon: ReactNode;
}

/** Vierkante knop met alleen een icoon (bijv. kaartbediening, sluiten). */
export function IconButton({ label, icon, size = "md", ...props }: IconButtonProps) {
  return (
    <Button aria-label={label} size={size} iconOnly {...props}>
      <span aria-hidden className="contents">{icon}</span>
    </Button>
  );
}
