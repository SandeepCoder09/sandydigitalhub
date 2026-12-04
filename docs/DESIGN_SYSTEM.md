# Design System — SANDY DIGITAL HUB & MIND ARENA

## Brand Aesthetic
Futuristic, calm, high-contrast dark technology interface inspired by precision telemetry instruments — original, disciplined, and legible on every viewport (never cluttered neon noise).

## Color Palette Tokens
| Token | Hex | Usage |
|-------|-----|-------|
| Deep Navy (`--sdh-bg`) | `#090D18` | Primary dark canvas background |
| Midnight Purple (`--sdh-surface`) | `#17152B` | Elevated panels, game cards, navigation rails |
| Electric Purple (`--sdh-primary`) | `#8B5CF6` | Primary actions, active rings, brand focal accent |
| Cyan (`--sdh-accent`) | `#22D3EE` | Precision highlights, timers, telemetry metrics |
| Crisp Ink (`--sdh-text`) | `#F8FAFC` | Primary text (WCAG AAA on `#090D18`) |
| Muted Slate (`--sdh-text-muted`) | `#94A3B8` | Secondary labels & metadata (WCAG AA compliant) |

> **Preservation Note:** Existing light-mode citizen service pages use `src/app/globals.css` CSS variables cleanly; futuristic Mind Arena & platform routes (`/`, `/mind-arena/**`, `/explore`, `/discover`, `/dashboard`) apply `.sdh-platform` (`#090D18` canvas) via `PageGuard.tsx` so legacy checkout/service/admin pages keep high contrast.

## Shared Primitives (`src/components/platform/DesignPrimitives.tsx`)
- `PlatformMotionProvider` — Wraps root app with Framer Motion `<MotionConfig reducedMotion="user">`.
- `PlatformBadge` — `tone?: 'purple' | 'cyan' | 'emerald' | 'amber' | 'slate'`.
- `GlassPanel` — `elevated?: boolean` applying `.sdh-glass` or `.sdh-glass-elevated`.
- `SectionHeader` — `eyebrow?: string`, `eyebrowTone`, `title: string`, `description?: string`, `align?: 'left' | 'center'`, `action?: ReactNode`.
- `EmptyTelemetryCard` — Standardized empty-state panel used wherever backend endpoints (`Phase 4–6`) are pending.

## Typography
- **Headings:** `Space Grotesk` (`--font-heading` / `.font-display`) — geometric precision
- **Body:** `Inter` (`--font-sans`) — clean readable UI text
- **Telemetry / Scores / Timers / Seeds:** `JetBrains Mono` (`--font-mono`) with `tabular-nums`

## Interaction & Motion Rules
- Respect `prefers-reduced-motion: reduce` globally — disable parallax/orbital/pulse loops and replace with clean opacity transitions.
- Restrained glow: maximum 1 soft border glow or top specular highlight per card; avoid heavy multi-layer drop shadows.
- Mobile-first controls: minimum `44x44px` tap targets on all game tiles, start/pause controls, and numeric keypads; full keyboard accessibility (`Tab`, `Space`/`Enter`, arrow/number keys where applicable) and ARIA live announcements for round state and score results.
