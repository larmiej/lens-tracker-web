import {
  LensCycle,
  LensType,
  LENS_TYPE_MAX_DAYS,
} from "./types";
import { sameDay, toISODay, todayISO } from "./dates";

function uuid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function createCycle(
  lensType: LensType,
  startDate: Date | string = new Date(),
): LensCycle {
  return {
    id: uuid(),
    startDate: toISODay(startDate),
    lensType,
    wearDates: [],
  };
}

export function maxDays(cycle: LensCycle): number {
  return LENS_TYPE_MAX_DAYS[cycle.lensType];
}

export function currentDay(cycle: LensCycle): number {
  return cycle.wearDates.length;
}

export function daysRemaining(cycle: LensCycle): number {
  return maxDays(cycle) - currentDay(cycle);
}

export function isOverdue(cycle: LensCycle): boolean {
  return currentDay(cycle) > maxDays(cycle);
}

export function hasWornOn(cycle: LensCycle, date: Date | string): boolean {
  return cycle.wearDates.some((d) => sameDay(d, date));
}

export function hasWornToday(cycle: LensCycle): boolean {
  return hasWornOn(cycle, new Date());
}

export function progressPercentage(cycle: LensCycle): number {
  return Math.min(currentDay(cycle) / maxDays(cycle), 1.0);
}

export function addWearEntry(
  cycle: LensCycle,
  date: Date | string = new Date(),
): LensCycle {
  if (hasWornOn(cycle, date)) return cycle;
  const next = [...cycle.wearDates, toISODay(date)].sort();
  return { ...cycle, wearDates: next };
}

export function removeWearEntry(
  cycle: LensCycle,
  date: Date | string,
): LensCycle {
  const next = cycle.wearDates.filter((d) => !sameDay(d, date));
  return { ...cycle, wearDates: next };
}

export function resetCycle(cycle: LensCycle): LensCycle {
  return createCycle(cycle.lensType, new Date());
}

export function updateStartDate(
  cycle: LensCycle,
  newDate: Date | string,
): LensCycle {
  return { ...cycle, startDate: toISODay(newDate) };
}

export function cycleDayForDate(
  cycle: LensCycle,
  date: Date | string,
): number | null {
  const sorted = [...cycle.wearDates].sort();
  const idx = sorted.findIndex((d) => sameDay(d, date));
  return idx === -1 ? null : idx + 1;
}

export function lastWornDate(cycle: LensCycle): string | null {
  if (cycle.wearDates.length === 0) return null;
  return [...cycle.wearDates].sort().slice(-1)[0];
}

export function isFutureDate(date: Date | string): boolean {
  const d = toISODay(date);
  return d > todayISO();
}
