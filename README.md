# Lens Tracker (Web)

A Next.js PWA port of the iOS **ContactLensesTracker** app. Tracks contact lens
replacement cycles entirely on-device (localStorage). Installable on iPhone and
Android home screens.

## Features

- Dashboard with circular progress ring, color-coded status, "Log Today's Wear"
- Daily / Biweekly / Monthly lens types
- Calendar history: month view, wear dots, today highlight, add/remove entries
- Recent entries list (10 most recent)
- Settings: change lens type, edit start date, reset cycle — all with confirmations
- Full cycle history preserved across resets and lens-type changes
- Dark mode (follows OS)
- PWA: installable, offline-capable shell, custom icons

## Stack

- Next.js 16 (App Router, webpack build — Serwist doesn't yet support Turbopack)
- TypeScript, Tailwind CSS v4
- Zustand + persist (localStorage)
- date-fns
- Serwist (service worker / PWA)
- sharp (icon generation)

## Develop

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build && pnpm start
pnpm lint
pnpm icons        # regenerate PWA icons from scripts/generate-icons.mjs
```

## Install on iPhone

1. Run `pnpm build && pnpm start` (or deploy)
2. Open the site in Safari on your iPhone
3. Tap the Share button → **Add to Home Screen**
4. Launches in standalone mode with the custom icon

## Layout

```
src/
  app/
    layout.tsx          PWA <head>, manifest, theme color
    page.tsx            Dashboard
    calendar/page.tsx   Calendar history
    sw.ts               Serwist service worker source
    globals.css
  components/           Sheet, ConfirmDialog, ProgressRing, StatusText,
                        PrimaryButton, MetadataRow, SettingsSheet,
                        CalendarGrid, DateDetailCard, RecentEntries
  lib/
    types.ts            LensType, LensCycle, CycleHistory
    cycle.ts            Pure functions: addWearEntry, daysRemaining, ...
    colors.ts           Color thresholds (0.67 / 0.81 / 1.0)
    status.ts           statusText() — matches iOS messaging
    dates.ts            startOfDay normalization, formatting
  store/
    useLensStore.ts     Zustand store w/ localStorage persist + legacy migration

public/
  manifest.webmanifest
  icons/                Generated PWA icons
scripts/
  generate-icons.mjs    SVG → PNG via sharp
```

## Parity with iOS app

Color thresholds, status messages, immutable cycle updates, history archiving on
reset/type-change, and `currentLensCycle` → `cycleHistory` migration all mirror
the SwiftUI implementation.
