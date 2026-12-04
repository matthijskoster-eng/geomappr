import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/** Centreert content tot max. 1440px, met responsieve zijmarges (16 → 24 → 40px). */
export function Container({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-content px-4 tablet:px-6 desktop:px-10",
        className,
      )}
      {...props}
    />
  );
}
