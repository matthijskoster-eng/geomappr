"use client";

import { AlertCircle } from "lucide-react";
import { useId, type ComponentPropsWithRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

const control =
  "w-full rounded-md border bg-surface px-3 text-body text-fg placeholder:text-fg-subtle " +
  "transition-colors duration-[var(--duration-fast)] " +
  "hover:border-fg-muted focus-visible:border-action focus-visible:outline-offset-0 " +
  "disabled:cursor-not-allowed disabled:bg-disabled disabled:text-disabled-fg";

export interface FieldProps {
  label: string;
  /** Verberg het label visueel (blijft beschikbaar voor schermlezers). */
  hideLabel?: boolean;
  hint?: string;
  error?: string;
  /** Tekst achter het label, bijv. "(optioneel)". Vertaald aanleveren. */
  optionalLabel?: string;
}

function FieldShell({
  id,
  label,
  hideLabel,
  hint,
  error,
  optionalLabel,
  hintId,
  errorId,
  children,
}: FieldProps & { id: string; hintId: string; errorId: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={cn("text-small font-semibold text-fg", hideLabel && "sr-only")}>
        {label}
        {optionalLabel && <span className="ml-1 font-regular text-fg-muted">{optionalLabel}</span>}
      </label>
      {children}
      {hint && (
        <p id={hintId} className="text-small text-fg-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="flex items-center gap-1.5 text-small font-medium text-error-fg">
          <AlertCircle aria-hidden className="size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

function useFieldIds(id?: string) {
  const generated = useId();
  const fieldId = id ?? generated;
  return { fieldId, hintId: `${fieldId}-hint`, errorId: `${fieldId}-error` };
}

export type InputProps = FieldProps & Omit<ComponentPropsWithRef<"input">, "size">;

/** Tekstveld met label, hulptekst en foutmelding, correct gekoppeld via aria. */
export function Input({ label, hideLabel, hint, error, optionalLabel, id, className, ...props }: InputProps) {
  const { fieldId, hintId, errorId } = useFieldIds(id);
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined;
  return (
    <FieldShell {...{ id: fieldId, label, hideLabel, hint, error, optionalLabel, hintId, errorId }}>
      <input
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          control,
          "h-11",
          error ? "border-error" : "border-line-strong",
          className,
        )}
        {...props}
      />
    </FieldShell>
  );
}

export type TextareaProps = FieldProps & ComponentPropsWithRef<"textarea">;

export function Textarea({ label, hideLabel, hint, error, optionalLabel, id, className, ...props }: TextareaProps) {
  const { fieldId, hintId, errorId } = useFieldIds(id);
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined;
  return (
    <FieldShell {...{ id: fieldId, label, hideLabel, hint, error, optionalLabel, hintId, errorId }}>
      <textarea
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(control, "min-h-24 py-2.5", error ? "border-error" : "border-line-strong", className)}
        {...props}
      />
    </FieldShell>
  );
}
