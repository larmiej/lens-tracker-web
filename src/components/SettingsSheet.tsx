"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { Sheet } from "./Sheet";
import { ConfirmDialog } from "./ConfirmDialog";
import { useLensStore } from "@/store/useLensStore";
import {
  LENS_TYPES,
  LENS_TYPE_DISPLAY_NAME,
  LENS_TYPE_SCHEDULE,
  LensType,
} from "@/lib/types";
import {
  currentDay,
  daysRemaining,
  maxDays,
} from "@/lib/cycle";
import { statusText } from "@/lib/status";
import { levelForDay, LEVEL_TEXT_CLASS } from "@/lib/colors";
import { formatMedium, toISODay } from "@/lib/dates";

interface Props {
  open: boolean;
  onClose: () => void;
}

function todayInput(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function isoToInput(iso: string): string {
  const d = new Date(iso);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function inputToISO(input: string): string {
  // input is yyyy-MM-dd interpreted in local time
  const [y, m, d] = input.split("-").map(Number);
  return toISODay(new Date(y, m - 1, d));
}

export function SettingsSheet({ open, onClose }: Props) {
  const cycle = useLensStore((s) => s.history.currentCycle);
  const startNewCycle = useLensStore((s) => s.startNewCycle);
  const changeLensType = useLensStore((s) => s.changeLensType);
  const resetCurrentCycle = useLensStore((s) => s.resetCurrentCycle);
  const setStartDate = useLensStore((s) => s.setStartDate);

  // Get Started form state
  const [newType, setNewType] = useState<LensType>("biweekly");
  const [newStart, setNewStart] = useState<string>(todayInput());

  // Confirm dialogs
  const [pendingType, setPendingType] = useState<LensType | null>(null);
  const [pendingStart, setPendingStart] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!cycle) {
    return (
      <Sheet open={open} onClose={onClose} title="Settings">
        <Section title="Get Started">
          <LensTypePicker value={newType} onChange={setNewType} />
          <LabeledRow label="Start Date">
            <input
              type="date"
              value={newStart}
              max={todayInput()}
              onChange={(e) => setNewStart(e.target.value)}
              className="rounded-lg bg-[var(--surface-2)] px-3 py-2 text-sm"
            />
          </LabeledRow>
          <button
            onClick={() => {
              startNewCycle(newType, inputToISO(newStart));
              onClose();
            }}
            className="mt-2 w-full rounded-2xl bg-[var(--primary)] py-3 text-sm font-semibold text-white"
          >
            Start Tracking
          </button>
        </Section>
      </Sheet>
    );
  }

  const day = currentDay(cycle);
  const max = maxDays(cycle);
  const remaining = daysRemaining(cycle);
  const level = levelForDay(day, max);

  return (
    <>
      <Sheet open={open} onClose={onClose} title="Settings">
        <Section title="Lens Type">
          <LensTypePicker
            value={cycle.lensType}
            onChange={(t) => {
              if (t !== cycle.lensType) setPendingType(t);
            }}
          />
        </Section>

        <Section title="Current Cycle">
          <LabeledRow label="Start Date">
            <input
              type="date"
              value={isoToInput(cycle.startDate)}
              max={todayInput()}
              onChange={(e) => setPendingStart(e.target.value)}
              className="rounded-lg bg-[var(--surface-2)] px-3 py-2 text-sm"
            />
          </LabeledRow>
          <Row label="Days Worn" value={`${day} of ${max}`} />
          <Row
            label="Days Remaining"
            value={`${remaining}`}
            valueClassName={LEVEL_TEXT_CLASS[level]}
          />
          <Row
            label="Status"
            value={statusText(cycle)}
            valueClassName={LEVEL_TEXT_CLASS[level] + " text-right text-xs"}
          />
        </Section>

        <Section title="Actions">
          <button
            onClick={() => setConfirmReset(true)}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-red-500/10 py-3 text-sm font-semibold text-red-500"
          >
            <RotateCcw size={16} />
            Reset Cycle
          </button>
        </Section>
      </Sheet>

      <ConfirmDialog
        open={pendingType !== null}
        title="Change Lens Type?"
        message="Changing lens type will reset your current cycle and start tracking from today. Your history will be preserved."
        confirmLabel="Change"
        destructive
        onCancel={() => setPendingType(null)}
        onConfirm={() => {
          if (pendingType) changeLensType(pendingType);
          setPendingType(null);
        }}
      />

      <ConfirmDialog
        open={pendingStart !== null}
        title="Change Start Date?"
        message={
          pendingStart
            ? `Change start date to ${formatMedium(inputToISO(pendingStart))}? Your wear history will be preserved.`
            : ""
        }
        confirmLabel="Change"
        onCancel={() => setPendingStart(null)}
        onConfirm={() => {
          if (pendingStart) setStartDate(inputToISO(pendingStart));
          setPendingStart(null);
        }}
      />

      <ConfirmDialog
        open={confirmReset}
        title="Reset Cycle?"
        message="This will clear your current cycle and start fresh. Your history will be preserved."
        confirmLabel="Reset"
        destructive
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          resetCurrentCycle();
          setConfirmReset(false);
        }}
      />
    </>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-6">
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
        {title}
      </h3>
      <div className="flex flex-col gap-2 rounded-2xl bg-[var(--surface-2)] p-3">
        {children}
      </div>
    </section>
  );
}

function Row({
  label,
  value,
  valueClassName,
}: {
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 px-1 py-1.5 text-sm">
      <span className="text-[var(--muted)]">{label}</span>
      <span className={`font-medium ${valueClassName ?? ""}`}>{value}</span>
    </div>
  );
}

function LabeledRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3 px-1 py-1.5 text-sm">
      <span className="text-[var(--muted)]">{label}</span>
      {children}
    </div>
  );
}

function LensTypePicker({
  value,
  onChange,
}: {
  value: LensType;
  onChange: (t: LensType) => void;
}) {
  return (
    <div className="flex flex-col gap-1">
      {LENS_TYPES.map((t) => {
        const selected = t === value;
        return (
          <button
            key={t}
            onClick={() => onChange(t)}
            className={`flex items-center justify-between rounded-xl px-3 py-3 text-left text-sm transition-colors ${
              selected
                ? "bg-[var(--primary)]/10 ring-1 ring-[var(--primary)]/30"
                : "hover:bg-[var(--surface)]"
            }`}
          >
            <div>
              <div className="font-medium">{LENS_TYPE_DISPLAY_NAME[t]}</div>
              <div className="text-xs text-[var(--muted)]">
                {LENS_TYPE_SCHEDULE[t]}
              </div>
            </div>
            <div
              className={`h-5 w-5 rounded-full border ${
                selected
                  ? "border-[var(--primary)] bg-[var(--primary)]"
                  : "border-[var(--border)]"
              }`}
            >
              {selected && (
                <div className="m-1 h-3 w-3 rounded-full bg-white" />
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
