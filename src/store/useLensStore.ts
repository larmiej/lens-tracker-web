"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { CycleHistory, LensCycle, LensType } from "@/lib/types";
import {
  addWearEntry,
  createCycle,
  hasWornOn,
  isFutureDate,
  removeWearEntry,
  updateStartDate,
} from "@/lib/cycle";

const STORAGE_KEY = "cycleHistory";
const LEGACY_KEY = "currentLensCycle";

interface LensState {
  history: CycleHistory;
  hydrated: boolean;
  setHydrated: () => void;

  startNewCycle: (type: LensType, startDate?: Date | string) => void;
  changeLensType: (type: LensType) => void;
  resetCurrentCycle: () => void;
  logWear: (date?: Date | string) => void;
  removeWear: (date: Date | string) => void;
  setStartDate: (date: Date | string) => void;
}

function emptyHistory(): CycleHistory {
  return { currentCycle: null, previousCycles: [] };
}

function archiveAndStartNew(
  history: CycleHistory,
  newCycle: LensCycle,
): CycleHistory {
  const prev = history.currentCycle
    ? [...history.previousCycles, history.currentCycle]
    : history.previousCycles;
  return { currentCycle: newCycle, previousCycles: prev };
}

export const useLensStore = create<LensState>()(
  persist(
    (set, get) => ({
      history: emptyHistory(),
      hydrated: false,
      setHydrated: () => set({ hydrated: true }),

      startNewCycle: (type, startDate = new Date()) => {
        const cycle = createCycle(type, startDate);
        set({ history: archiveAndStartNew(get().history, cycle) });
      },

      changeLensType: (type) => {
        const cycle = createCycle(type, new Date());
        set({ history: archiveAndStartNew(get().history, cycle) });
      },

      resetCurrentCycle: () => {
        const cur = get().history.currentCycle;
        const type = cur?.lensType ?? "biweekly";
        const cycle = createCycle(type, new Date());
        set({ history: archiveAndStartNew(get().history, cycle) });
      },

      logWear: (date = new Date()) => {
        if (isFutureDate(date)) return;
        const { history } = get();
        const cur = history.currentCycle;
        if (!cur) return;
        if (hasWornOn(cur, date)) return;
        const next = addWearEntry(cur, date);
        set({ history: { ...history, currentCycle: next } });
      },

      removeWear: (date) => {
        const { history } = get();
        const cur = history.currentCycle;
        if (!cur) return;
        const next = removeWearEntry(cur, date);
        set({ history: { ...history, currentCycle: next } });
      },

      setStartDate: (date) => {
        if (isFutureDate(date)) return;
        const { history } = get();
        const cur = history.currentCycle;
        if (!cur) return;
        const next = updateStartDate(cur, date);
        set({ history: { ...history, currentCycle: next } });
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ history: s.history }),
      onRehydrateStorage: () => (state) => {
        // Legacy migration: if no cycleHistory but currentLensCycle exists.
        if (typeof window === "undefined") return;
        try {
          const legacy = localStorage.getItem(LEGACY_KEY);
          if (
            legacy &&
            state &&
            !state.history.currentCycle &&
            state.history.previousCycles.length === 0
          ) {
            const parsed = JSON.parse(legacy) as LensCycle;
            state.history = {
              currentCycle: parsed,
              previousCycles: [],
            };
            localStorage.removeItem(LEGACY_KEY);
          }
        } catch {
          // ignore
        }
        state?.setHydrated();
      },
    },
  ),
);
