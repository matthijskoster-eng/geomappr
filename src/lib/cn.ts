import { clsx, type ClassValue } from "clsx";

/** Voegt classNames samen. Bewust zonder tailwind-merge: varianten mogen elkaar niet overschrijven. */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
