export type LensStatusLevel = "healthy" | "caution" | "warning" | "critical";

export function levelForDay(day: number, maxDays: number): LensStatusLevel {
  const pct = day / maxDays;
  if (pct < 0.67) return "healthy";
  if (pct < 0.81) return "caution";
  if (pct < 1.0) return "warning";
  return "critical";
}

export const LEVEL_HEX: Record<LensStatusLevel, string> = {
  healthy: "#34C759",
  caution: "#FFCC00",
  warning: "#FF9500",
  critical: "#FF3B30",
};

// Tailwind text classes for each level (light + dark consistent).
export const LEVEL_TEXT_CLASS: Record<LensStatusLevel, string> = {
  healthy: "text-emerald-500",
  caution: "text-yellow-500",
  warning: "text-orange-500",
  critical: "text-red-500",
};

export const PRIMARY_BLUE = "#0A7AFF";
export const PRIMARY_BLUE_DEEP = "#0051D5";
