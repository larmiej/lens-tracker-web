"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, Check, Eye, Settings as SettingsIcon } from "lucide-react";
import { useLensStore } from "@/store/useLensStore";
import { ProgressRing } from "@/components/ProgressRing";
import { StatusText } from "@/components/StatusText";
import { PrimaryButton } from "@/components/PrimaryButton";
import { MetadataRow } from "@/components/MetadataRow";
import { SettingsSheet } from "@/components/SettingsSheet";
import {
  currentDay,
  hasWornToday,
  lastWornDate,
  maxDays,
} from "@/lib/cycle";
import { levelForDay } from "@/lib/colors";
import { statusText } from "@/lib/status";
import { formatMedium } from "@/lib/dates";

export default function Home() {
  const cycle = useLensStore((s) => s.history.currentCycle);
  const hydrated = useLensStore((s) => s.hydrated);
  const logWear = useLensStore((s) => s.logWear);

  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 pt-[env(safe-area-inset-top)]">
      <header className="flex items-center justify-between py-4">
        <h1 className="text-lg font-semibold">Lens Tracker</h1>
        <button
          onClick={() => setSettingsOpen(true)}
          className="rounded-full p-2 hover:bg-[var(--surface-2)]"
          aria-label="Settings"
        >
          <SettingsIcon size={20} />
        </button>
      </header>

      {!hydrated ? (
        <div className="flex flex-1 items-center justify-center text-sm text-[var(--muted)]">
          Loading…
        </div>
      ) : cycle ? (
        <ActiveCycle
          cycle={cycle}
          onLog={() => logWear()}
          onOpenSettings={() => setSettingsOpen(true)}
        />
      ) : (
        <EmptyState onOpenSettings={() => setSettingsOpen(true)} />
      )}

      <SettingsSheet
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
}

function ActiveCycle({
  cycle,
  onLog,
  onOpenSettings,
}: {
  cycle: NonNullable<ReturnType<typeof useLensStore.getState>["history"]["currentCycle"]>;
  onLog: () => void;
  onOpenSettings: () => void;
}) {
  void onOpenSettings;
  const day = currentDay(cycle);
  const max = maxDays(cycle);
  const level = levelForDay(day, max);
  const worn = hasWornToday(cycle);
  const lastIso = lastWornDate(cycle);

  return (
    <div className="flex flex-1 flex-col items-center gap-8 py-6">
      <ProgressRing
        day={day}
        maxDays={max}
        level={level}
        lensType={cycle.lensType}
      />

      <StatusText text={statusText(cycle)} level={level} />

      <div className="w-full">
        <PrimaryButton
          onClick={onLog}
          disabled={worn}
          variant={worn ? "success" : "primary"}
          icon={worn ? <Check size={20} /> : undefined}
        >
          {worn ? "Logged for Today" : "Log Today's Wear"}
        </PrimaryButton>
      </div>

      <div className="w-full rounded-2xl bg-[var(--surface)] px-4 py-2">
        <MetadataRow
          label="Last worn"
          value={lastIso ? formatMedium(lastIso) : "—"}
        />
        <div className="h-px bg-[var(--border)]" />
        <MetadataRow label="Cycle started" value={formatMedium(cycle.startDate)} />
      </div>

      <Link
        href="/calendar"
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--surface)] py-4 text-sm font-medium text-[var(--primary)] hover:bg-[var(--surface-2)]"
      >
        <Calendar size={16} />
        View Calendar History
      </Link>
    </div>
  );
}

function EmptyState({ onOpenSettings }: { onOpenSettings: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 py-10 text-center">
      <Eye size={64} className="text-[var(--primary)]" />
      <div className="space-y-1">
        <h2 className="text-lg font-semibold">No active lens cycle</h2>
        <p className="text-sm text-[var(--muted)]">
          Set your lens type and start date to begin tracking.
        </p>
      </div>
      <button
        onClick={onOpenSettings}
        className="rounded-2xl bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white"
      >
        Open Settings
      </button>
    </div>
  );
}
