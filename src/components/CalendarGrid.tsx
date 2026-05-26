"use client";

import {
  addMonths,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { sameDay, toISODay } from "@/lib/dates";

interface Props {
  month: Date;
  onMonthChange: (d: Date) => void;
  selected: Date | null;
  onSelect: (d: Date | null) => void;
  wornDates: string[];
}

export function CalendarGrid({
  month,
  onMonthChange,
  selected,
  onSelect,
  wornDates,
}: Props) {
  const start = startOfWeek(startOfMonth(month), { weekStartsOn: 0 });
  const end = endOfWeek(endOfMonth(month), { weekStartsOn: 0 });

  const days: Date[] = [];
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    days.push(new Date(d));
  }

  const today = new Date();
  const weekdays = ["S", "M", "T", "W", "T", "F", "S"];

  return (
    <div className="rounded-2xl bg-[var(--surface)] p-3">
      <div className="mb-3 flex items-center justify-between">
        <button
          onClick={() => onMonthChange(addMonths(month, -1))}
          className="rounded-full p-2 hover:bg-[var(--surface-2)]"
          aria-label="Previous month"
        >
          <ChevronLeft size={18} />
        </button>
        <div className="text-sm font-semibold">
          {format(month, "MMMM yyyy")}
        </div>
        <button
          onClick={() => onMonthChange(addMonths(month, 1))}
          className="rounded-full p-2 hover:bg-[var(--surface-2)]"
          aria-label="Next month"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-[var(--muted)]">
        {weekdays.map((w, i) => (
          <div key={i} className="py-1">
            {w}
          </div>
        ))}
      </div>

      <div className="mt-1 grid grid-cols-7 gap-1">
        {days.map((d) => {
          const inMonth = isSameMonth(d, month);
          const isToday = sameDay(d, today);
          const isSelected = selected ? sameDay(d, selected) : false;
          const isWorn = wornDates.some((w) => sameDay(w, d));

          return (
            <button
              key={d.toISOString()}
              onClick={() => {
                if (isSelected) onSelect(null);
                else onSelect(d);
              }}
              className={`relative flex h-11 items-center justify-center rounded-lg text-sm ${
                inMonth ? "" : "text-[var(--muted)]/50"
              } ${
                isSelected
                  ? "bg-[var(--primary)] text-white"
                  : isToday
                    ? "ring-1 ring-[var(--primary)]"
                    : "hover:bg-[var(--surface-2)]"
              }`}
            >
              <span>{d.getDate()}</span>
              {isWorn && (
                <span
                  className={`absolute bottom-1 h-1.5 w-1.5 rounded-full ${
                    isSelected ? "bg-white" : "bg-emerald-500"
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export { toISODay };
