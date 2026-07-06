import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind class names with conflict resolution. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a Date to the `YYYY-MM-DD` value used by date inputs. */
export function toDateValue(date: Date): string {
  return date.toISOString().split("T")[0];
}
