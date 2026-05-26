import {
  LensCycle,
} from "./types";
import {
  currentDay,
  daysRemaining,
  maxDays,
} from "./cycle";

function plural(n: number): string {
  return n === 1 ? "day" : "days";
}

export function statusText(cycle: LensCycle | null): string {
  if (!cycle) return "No active lens cycle";

  const day = currentDay(cycle);
  const max = maxDays(cycle);
  const remaining = daysRemaining(cycle);

  // Daily lenses special case
  if (max === 1) {
    return day === 0 ? "Ready to wear" : "Replace with fresh lenses";
  }

  // Overdue
  if (day > max) {
    const overdue = Math.abs(remaining);
    return `${overdue} ${plural(overdue)} overdue — replace immediately`;
  }

  // Replacement day
  if (day === max) {
    return "Replace today";
  }

  const pct = day / max;
  if (pct < 0.67) {
    return `Looking good! ${remaining} ${plural(remaining)} until replacement`;
  }
  if (pct < 0.81) {
    return `Replace in ${remaining} ${plural(remaining)}`;
  }
  return `Replace soon — ${remaining} ${plural(remaining)} remaining`;
}
