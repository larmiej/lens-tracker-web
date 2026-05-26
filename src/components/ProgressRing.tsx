"use client";

import { LensStatusLevel, LEVEL_HEX } from "@/lib/colors";
import { LENS_TYPE_DISPLAY_NAME, LensType } from "@/lib/types";

interface Props {
  day: number;
  maxDays: number;
  level: LensStatusLevel;
  lensType: LensType;
  size?: number;
  stroke?: number;
}

export function ProgressRing({
  day,
  maxDays,
  level,
  lensType,
  size = 220,
  stroke = 16,
}: Props) {
  const radius = (size - stroke) / 2;
  const circ = 2 * Math.PI * radius;
  const pct = Math.min(day / maxDays, 1);
  const offset = circ * (1 - pct);
  const color = LEVEL_HEX[level];

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        className="-rotate-90 transition-[stroke-dashoffset] duration-500"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--surface-2)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 600ms ease, stroke 300ms ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
          Day
        </div>
        <div className="text-5xl font-semibold tracking-tight tabular-nums">
          {day}
          <span className="text-[var(--muted)]">/{maxDays}</span>
        </div>
        <div className="mt-1 text-sm font-medium text-[var(--muted)]">
          {LENS_TYPE_DISPLAY_NAME[lensType]}
        </div>
      </div>
    </div>
  );
}
