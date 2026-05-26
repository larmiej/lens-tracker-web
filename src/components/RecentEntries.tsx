"use client";

import { CalendarClock, Check } from "lucide-react";
import { LensCycle } from "@/lib/types";
import { formatMedium } from "@/lib/dates";

interface Props {
  cycle: LensCycle;
  onSelectDate: (d: Date) => void;
}

export function RecentEntries({ cycle, onSelectDate }: Props) {
  const sorted = [...cycle.wearDates].sort();
  const recent = sorted.slice(-10).reverse();

  if (recent.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-2xl bg-[var(--surface)] p-8 text-center text-[var(--muted)]">
        <CalendarClock size={24} />
        <p className="text-sm">No wear entries yet</p>
      </div>
    );
  }

  return (
    <ul className="overflow-hidden rounded-2xl bg-[var(--surface)]">
      {recent.map((iso) => {
        const day = sorted.indexOf(iso) + 1;
        return (
          <li key={iso}>
            <button
              onClick={() => onSelectDate(new Date(iso))}
              className="flex w-full items-center justify-between border-b border-[var(--border)] px-4 py-3 text-left last:border-b-0 hover:bg-[var(--surface-2)]"
            >
              <div>
                <div className="text-sm font-medium">{formatMedium(iso)}</div>
                <div className="text-xs text-[var(--muted)]">
                  Day {day} of cycle
                </div>
              </div>
              <Check size={18} className="text-emerald-500" />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
