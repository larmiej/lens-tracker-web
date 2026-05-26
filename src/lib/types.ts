export type LensType = "daily" | "biweekly" | "monthly";

export const LENS_TYPE_MAX_DAYS: Record<LensType, number> = {
  daily: 1,
  biweekly: 14,
  monthly: 30,
};

export const LENS_TYPE_DISPLAY_NAME: Record<LensType, string> = {
  daily: "Daily",
  biweekly: "Biweekly",
  monthly: "Monthly",
};

export const LENS_TYPE_SCHEDULE: Record<LensType, string> = {
  daily: "Replace every day",
  biweekly: "Replace every 14 days",
  monthly: "Replace every 30 days",
};

export const LENS_TYPES: LensType[] = ["daily", "biweekly", "monthly"];

export interface LensCycle {
  id: string;
  startDate: string; // ISO date, normalized to start of day
  lensType: LensType;
  wearDates: string[]; // ISO dates, normalized to start of day, unique
}

export interface CycleHistory {
  currentCycle: LensCycle | null;
  previousCycles: LensCycle[];
}
