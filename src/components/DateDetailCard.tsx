"use client";

import { Plus, Trash2 } from "lucide-react";
import { LensCycle } from "@/lib/types";
import { cycleDayForDate, hasWornOn, isFutureDate } from "@/lib/cycle";
import { formatFull } from "@/lib/dates";

interface Props {
  date: Date;
  cycle: LensCycle;
  onAdd: () => void;
  onRemove: () => void;
}

export function DateDetailCard({ date, cycle, onAdd, onRemove }: Props) {
  const worn = hasWornOn(cycle, date);
  const future = isFutureDate(date);
  const cycleDay = worn ? cycleDayForDate(cycle, date) : null;

  return (
    <div className="rounded-2xl bg-[var(--surface)] p-4 shadow-sm">
      <div className="text-sm font-semibold">{formatFull(date)}</div>
      <div className="mt-1 text-sm text-[var(--muted)]">
        {worn
          ? cycleDay
            ? `Worn — day ${cycleDay} of current cycle`
            : "Worn"
          : future
            ? "Future date"
            : "Not worn"}
      </div>
      {!future && (
        <button
          onClick={worn ? onRemove : onAdd}
          className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold ${
            worn
              ? "bg-red-500/10 text-red-500"
              : "bg-[var(--primary)] text-white"
          }`}
        >
          {worn ? <Trash2 size={16} /> : <Plus size={16} />}
          {worn ? "Remove Entry" : "Add Entry"}
        </button>
      )}
    </div>
  );
}
