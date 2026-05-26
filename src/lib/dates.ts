import { startOfDay, isSameDay, parseISO, format } from "date-fns";

export function toStartOfDay(date: Date | string): Date {
  const d = typeof date === "string" ? parseISO(date) : date;
  return startOfDay(d);
}

export function toISODay(date: Date | string): string {
  return toStartOfDay(date).toISOString();
}

export function sameDay(a: Date | string, b: Date | string): boolean {
  return isSameDay(toStartOfDay(a), toStartOfDay(b));
}

export function todayISO(): string {
  return toISODay(new Date());
}

export function formatMedium(date: Date | string): string {
  return format(toStartOfDay(date), "MMM d, yyyy");
}

export function formatFull(date: Date | string): string {
  return format(toStartOfDay(date), "EEEE, MMMM d, yyyy");
}

export function formatMonthYear(date: Date | string): string {
  return format(toStartOfDay(date), "MMMM yyyy");
}
