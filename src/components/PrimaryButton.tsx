"use client";

import { ReactNode, useState } from "react";

interface Props {
  onClick?: () => void;
  disabled?: boolean;
  variant?: "primary" | "success";
  icon?: ReactNode;
  children: ReactNode;
}

export function PrimaryButton({
  onClick,
  disabled,
  variant = "primary",
  icon,
  children,
}: Props) {
  const [popping, setPopping] = useState(false);

  const bg =
    variant === "success"
      ? "bg-emerald-500 hover:bg-emerald-500"
      : disabled
        ? "bg-[var(--surface-2)] text-[var(--muted)]"
        : "bg-[var(--primary)] hover:bg-[var(--primary-deep)]";

  const text =
    disabled && variant !== "success" ? "text-[var(--muted)]" : "text-white";

  const handleClick = () => {
    if (disabled) return;
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(15);
      } catch {
        /* noop */
      }
    }
    setPopping(true);
    window.setTimeout(() => setPopping(false), 200);
    onClick?.();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      className={`flex h-[68px] w-full items-center justify-center gap-2 rounded-2xl text-base font-semibold transition-colors ${bg} ${text} ${
        popping ? "animate-pop" : ""
      } ${disabled ? "cursor-not-allowed" : ""}`}
    >
      {icon}
      {children}
    </button>
  );
}
