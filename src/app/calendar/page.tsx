"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useLensStore } from "@/store/useLensStore";
import { CalendarGrid } from "@/components/CalendarGrid";
import { DateDetailCard } from "@/components/DateDetailCard";
import { RecentEntries } from "@/components/RecentEntries";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { hasWornOn } from "@/lib/cycle";

export default function CalendarPage() {
  const cycle = useLensStore((s) => s.history.currentCycle);
  const hydrated = useLensStore((s) => s.hydrated);
  const logWear = useLensStore((s) => s.logWear);
  const removeWear = useLensStore((s) => s.removeWear);

  const [month, setMonth] = useState<Date>(new Date());
  const [selected, setSelected] = useState<Date | null>(new Date());
  const [confirmRemove, setConfirmRemove] = useState<Date | null>(null);

  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col gap-4 px-4 pb-10 pt-[env(safe-area-inset-top)]">
      <header className="flex items-center justify-between py-4">
        <Link
          href="/"
          className="flex items-center gap-1 text-sm font-medium text-[var(--primary)]"
        >
          <ChevronLeft size={18} />
          Dashboard
        </Link>
        <h1 className="text-base font-semibold">Calendar</h1>
        <div className="w-16" />
      </header>

      {!hydrated || !cycle ? (
        <div className="mt-10 text-center text-sm text-[var(--muted)]">
          No active cycle. Start one from the dashboard.
        </div>
      ) : (
        <>
          <CalendarGrid
            month={month}
            onMonthChange={setMonth}
            selected={selected}
            onSelect={(d) => {
              setSelected(d);
              if (d) setMonth(d);
            }}
            wornDates={cycle.wearDates}
          />

          {selected && (
            <DateDetailCard
              date={selected}
              cycle={cycle}
              onAdd={() => logWear(selected)}
              onRemove={() => setConfirmRemove(selected)}
            />
          )}

          <div>
            <h2 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              Recent Entries
            </h2>
            <RecentEntries
              cycle={cycle}
              onSelectDate={(d) => {
                setSelected(d);
                setMonth(d);
              }}
            />
          </div>

          <ConfirmDialog
            open={confirmRemove !== null}
            title="Remove Entry?"
            message="Remove this wear entry from your cycle history?"
            confirmLabel="Remove"
            destructive
            onCancel={() => setConfirmRemove(null)}
            onConfirm={() => {
              if (confirmRemove && cycle && hasWornOn(cycle, confirmRemove)) {
                removeWear(confirmRemove);
              }
              setConfirmRemove(null);
            }}
          />
        </>
      )}
    </div>
  );
}
